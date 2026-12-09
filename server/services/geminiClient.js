import { GoogleGenAI } from '@google/genai';
import { AppError } from '../utils/errors.js';

let cachedClient = null;
let cachedKey = null;

export const DEFAULT_GEMINI_MODEL = 'gemini-3.8-flash';

/**
 * Return the configured Gemini Flash model name.
 */
export function getGeminiModel() {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
}

/**
 * Lazily initialize and return the GoogleGenAI client using GEMINI_API_KEY
 * from the server environment (after dotenv has loaded).
 */
export function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new AppError(
      'Gemini API key is not configured on the server.',
      500,
      'GEMINI_NOT_CONFIGURED'
    );
  }

  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({ apiKey });
    cachedKey = apiKey;
  }

  return cachedClient;
}
