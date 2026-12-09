import { Type } from '@google/genai';
import { AppError } from '../utils/errors.js';
import { getGeminiClient, getGeminiModel } from './geminiClient.js';

const SYSTEM_INSTRUCTION = `You are FormFlow AI, a careful assistant that helps users understand and complete form questions.

Follow these strict rules for EVERY question:
1. Return one result object per input question using its exact 0-based "questionIndex".
2. "category": Provide a concise 2-3 word topic label (e.g., "Background & Experience", "Motivation & Fit", "Problem Solving", "Technical & Skills", "Logistics & Availability").
3. "explanation": Explain what the form question is asking in clear, simple English (1-2 short sentences).
4. "suggestedAnswer": Draft an answer using ONLY facts explicitly supplied in USER_CONTEXT.
   - NEVER invent, guess, or assume personal information (names, dates, companies, metrics, degrees, skills, locations, availability, or experiences not stated in USER_CONTEXT).
   - If USER_CONTEXT supports part of the answer, write that part clearly and insert explicit bracketed placeholders such as [Add your preferred start date] for any missing facts.
   - If USER_CONTEXT is empty or provides no relevant facts for that question, do not fabricate a sample persona; write a clear prompt starting with "User input required:" such as "User input required: [Add your relevant background or details here]".
5. "missingInfo": Return an array of short, specific items listing any facts missing from USER_CONTEXT that are needed to complete the answer accurately. Return [] only if USER_CONTEXT already provides everything required.`;

const ANALYZE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          questionIndex: { type: Type.INTEGER },
          category: { type: Type.STRING },
          explanation: { type: Type.STRING },
          suggestedAnswer: { type: Type.STRING },
          missingInfo: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: [
          'questionIndex',
          'category',
          'explanation',
          'suggestedAnswer',
          'missingInfo',
        ],
      },
    },
  },
  required: ['items'],
};

function buildUserPrompt(questions, userContext) {
  const formattedQuestions = questions
    .map((question, index) => `[${index}] ${question}`)
    .join('\n');

  const contextBlock = userContext
    ? userContext
    : 'NONE PROVIDED (do not invent any personal details; mark all needed details as missing).';

  return `USER_CONTEXT:
${contextBlock}

FORM_QUESTIONS:
${formattedQuestions}`;
}

function parseGeminiJson(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new AppError(
      'Gemini returned an empty response.',
      502,
      'GEMINI_EMPTY_RESPONSE'
    );
  }

  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || !Array.isArray(parsed.items)) {
      throw new Error('Missing items array');
    }
    return parsed.items;
  } catch {
    throw new AppError(
      'Gemini returned an invalid structured response.',
      502,
      'GEMINI_INVALID_RESPONSE'
    );
  }
}

function mapGeminiError(error) {
  if (error instanceof AppError) {
    return error;
  }

  const status = error?.status || error?.statusCode;
  const msg = String(error?.message || '').toLowerCase();

  if (status === 401 || status === 403 || msg.includes('api key') || msg.includes('permission_denied')) {
    return new AppError(
      'Gemini API authentication failed. Verify the server configuration.',
      502,
      'GEMINI_AUTH_ERROR'
    );
  }

  if (status === 429 || msg.includes('quota') || msg.includes('resource_exhausted') || msg.includes('rate limit')) {
    return new AppError(
      'Gemini API rate limit reached. Please wait a moment and try again.',
      429,
      'GEMINI_RATE_LIMITED'
    );
  }

  if (status === 404 || msg.includes('not found')) {
    return new AppError(
      'Configured Gemini model is not available for this API key.',
      502,
      'GEMINI_MODEL_UNAVAILABLE'
    );
  }

  if (status === 400 || msg.includes('invalid_argument')) {
    return new AppError(
      'Gemini rejected the analysis request.',
      400,
      'GEMINI_BAD_REQUEST'
    );
  }

  if (status >= 500 || msg.includes('unavailable') || msg.includes('timeout') || msg.includes('fetch')) {
    return new AppError(
      'Gemini AI service is temporarily unavailable. Please try again.',
      503,
      'GEMINI_UNAVAILABLE'
    );
  }

  return new AppError(
    'Failed to analyze form questions with Gemini AI.',
    502,
    'GEMINI_UPSTREAM_ERROR'
  );
}

/**
 * Analyze validated form questions in memory using Google Gemini Flash
 * and return structured JSON results. Never persists or logs user context.
 */
export async function analyzeFormQuestions({ questions, userContext }) {
  const hasUserContext = Boolean(userContext);
  const ai = getGeminiClient();
  const model = getGeminiModel();

  let response;
  try {
    response = await ai.models.generateContent({
      model,
      contents: buildUserPrompt(questions, userContext),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2,
        responseMimeType: 'application/json',
        responseSchema: ANALYZE_RESPONSE_SCHEMA,
      },
    });
  } catch (error) {
    throw mapGeminiError(error);
  }

  const rawItems = parseGeminiJson(response?.text);

  // Index by questionIndex so output always stays aligned with input questions
  const byIndex = new Map();
  rawItems.forEach((item, fallbackIdx) => {
    const idx = Number.isInteger(item?.questionIndex) ? item.questionIndex : fallbackIdx;
    if (!byIndex.has(idx)) {
      byIndex.set(idx, item);
    }
  });

  const results = questions.map((question, index) => {
    const item = byIndex.get(index) || {};
    const missingInfo = Array.isArray(item.missingInfo)
      ? item.missingInfo.map((entry) => String(entry).trim()).filter(Boolean)
      : ['Relevant personal details not provided'];

    const rawSuggestedAnswer =
      typeof item.suggestedAnswer === 'string' && item.suggestedAnswer.trim()
        ? item.suggestedAnswer.trim()
        : 'User input required: [Please provide details to answer this question]';

    const hasMissingInfo = missingInfo.length > 0;
    const suggestedAnswer =
      hasMissingInfo && !rawSuggestedAnswer.toLowerCase().includes('user input required')
        ? `User input required: ${rawSuggestedAnswer.replace(/^Missing information:\s*/i, '')}`
        : rawSuggestedAnswer;

    const explanation =
      typeof item.explanation === 'string' && item.explanation.trim()
        ? item.explanation.trim()
        : 'This question asks for relevant details to help evaluate your submission.';

    const category =
      typeof item.category === 'string' && item.category.trim()
        ? item.category.trim()
        : 'General';

    return {
      id: `q-${index + 1}`,
      question,
      category,
      explanation,
      suggestedAnswer,
      answer: suggestedAnswer,
      missingInfo,
      hasMissingInfo,
      missingInfoStatus: hasMissingInfo ? 'User input required' : 'Complete',
      isMock: false,
    };
  });

  return {
    status: 'ok',
    mode: 'gemini',
    model,
    meta: {
      questionCount: results.length,
      hasUserContext,
      processedAt: new Date().toISOString(),
    },
    results,
  };
}
