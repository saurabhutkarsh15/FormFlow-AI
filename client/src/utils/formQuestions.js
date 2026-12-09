/**
 * Client-side form question parsing and sample prompts for the FormFlow AI workspace.
 */

export const MAX_QUESTIONS = 25;
export const MAX_QUESTION_LENGTH = 1000;
export const MAX_QUESTIONS_TEXT_LENGTH = 10000;
export const MAX_CONTEXT_LENGTH = 4000;

export const SAMPLE_QUESTIONS = `1. What programming languages or frameworks do you use?
2. Why are you interested in joining this program or role?
3. What is your phone number and preferred interview date?`;

export const SAMPLE_USER_INFO =
  'Full-stack developer with 3 years of experience building React and Express.js web applications.';

/**
 * Split raw pasted text into individual non-empty question strings.
 */
export function parseFormQuestions(rawText) {
  if (!rawText || !rawText.trim()) {
    return [];
  }

  return rawText
    .split(/\r?\n+/)
    .map((line) => line.replace(/^\s*(?:\d+[.):-]|[-*•])\s*/, '').trim())
    .filter(Boolean);
}

/**
 * Validate questions and optional user context before calling POST /api/analyze.
 * Returns an error message string if invalid, or null if valid.
 */
export function validateWorkspaceInput(questionsText, userContext = '') {
  if (!questionsText || !questionsText.trim()) {
    return 'Please paste at least one form question before analyzing.';
  }

  if (questionsText.length > MAX_QUESTIONS_TEXT_LENGTH) {
    return `Questions input exceeds the ${MAX_QUESTIONS_TEXT_LENGTH.toLocaleString()}-character limit.`;
  }

  const parsed = parseFormQuestions(questionsText);
  if (parsed.length === 0) {
    return 'Please provide at least one non-empty form question.';
  }

  if (parsed.length > MAX_QUESTIONS) {
    return `Please analyze at most ${MAX_QUESTIONS} questions at a time (currently ${parsed.length}).`;
  }

  const oversizedIdx = parsed.findIndex((q) => q.length > MAX_QUESTION_LENGTH);
  if (oversizedIdx !== -1) {
    return `Question ${oversizedIdx + 1} exceeds the ${MAX_QUESTION_LENGTH}-character limit.`;
  }

  if (userContext && userContext.trim().length > MAX_CONTEXT_LENGTH) {
    return `Your optional information exceeds the ${MAX_CONTEXT_LENGTH.toLocaleString()}-character limit.`;
  }

  return null;
}
