import { AppError } from './errors.js';

const MAX_QUESTIONS = 25;
const MAX_QUESTION_LENGTH = 1000;
const MAX_QUESTIONS_TEXT_LENGTH = 10000;
const MAX_CONTEXT_LENGTH = 4000;

/**
 * Normalize a single question line by trimming whitespace and stripping list numbering/bullets.
 */
function normalizeQuestionLine(line) {
  return line.replace(/^\s*(?:\d+[.):-]|[-*•])\s*/, '').trim();
}

/**
 * Validate and normalize the payload for POST /api/analyze.
 * Supports `questions` as either a multi-line string or an array of strings,
 * and `userContext` as an optional string (kept strictly in-memory for this request).
 */
export function validateAnalyzeInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new AppError(
      'Request body must be a JSON object.',
      400,
      'INVALID_BODY'
    );
  }

  const { questions, userContext } = body;

  if (questions === undefined || questions === null) {
    throw new AppError(
      'The "questions" field is required.',
      400,
      'MISSING_QUESTIONS'
    );
  }

  let parsedQuestions = [];

  if (typeof questions === 'string') {
    if (questions.length > MAX_QUESTIONS_TEXT_LENGTH) {
      throw new AppError(
        `Questions input exceeds the ${MAX_QUESTIONS_TEXT_LENGTH}-character limit.`,
        400,
        'QUESTIONS_TOO_LONG'
      );
    }

    parsedQuestions = questions
      .split(/\r?\n+/)
      .map(normalizeQuestionLine)
      .filter(Boolean);
  } else if (Array.isArray(questions)) {
    for (let i = 0; i < questions.length; i += 1) {
      if (typeof questions[i] !== 'string') {
        throw new AppError(
          `Question at index ${i} must be a string.`,
          400,
          'INVALID_QUESTION_TYPE',
          { index: i }
        );
      }
      const cleaned = normalizeQuestionLine(questions[i]);
      if (cleaned) {
        parsedQuestions.push(cleaned);
      }
    }
  } else {
    throw new AppError(
      'The "questions" field must be a string or an array of strings.',
      400,
      'INVALID_QUESTIONS_TYPE'
    );
  }

  if (parsedQuestions.length === 0) {
    throw new AppError(
      'Please provide at least one non-empty form question.',
      400,
      'EMPTY_QUESTIONS'
    );
  }

  if (parsedQuestions.length > MAX_QUESTIONS) {
    throw new AppError(
      `Too many questions provided. Maximum allowed is ${MAX_QUESTIONS} per request.`,
      400,
      'TOO_MANY_QUESTIONS',
      { maxQuestions: MAX_QUESTIONS, received: parsedQuestions.length }
    );
  }

  const oversizedIndex = parsedQuestions.findIndex((q) => q.length > MAX_QUESTION_LENGTH);
  if (oversizedIndex !== -1) {
    throw new AppError(
      `Question ${oversizedIndex + 1} exceeds the ${MAX_QUESTION_LENGTH}-character limit.`,
      400,
      'QUESTION_TOO_LONG',
      { index: oversizedIndex, maxLength: MAX_QUESTION_LENGTH }
    );
  }

  let normalizedContext = '';
  if (userContext !== undefined && userContext !== null) {
    if (typeof userContext !== 'string') {
      throw new AppError(
        'The optional "userContext" field must be a string.',
        400,
        'INVALID_USER_CONTEXT'
      );
    }
    normalizedContext = userContext.trim();
    if (normalizedContext.length > MAX_CONTEXT_LENGTH) {
      throw new AppError(
        `Optional "userContext" exceeds the ${MAX_CONTEXT_LENGTH}-character limit.`,
        400,
        'USER_CONTEXT_TOO_LONG',
        { maxLength: MAX_CONTEXT_LENGTH }
      );
    }
  }

  return {
    questions: parsedQuestions,
    userContext: normalizedContext,
  };
}
