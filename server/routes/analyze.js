import { Router } from 'express';
import { validateAnalyzeInput } from '../utils/validateAnalyzeInput.js';
import { analyzeFormQuestions } from '../services/analyzeService.js';

const router = Router();

/**
 * Analyze form questions with optional in-memory user context.
 * POST /api/analyze
 */
router.post('/', async (req, res, next) => {
  try {
    const validatedInput = validateAnalyzeInput(req.body);
    const analysis = await analyzeFormQuestions(validatedInput);
    res.status(200).json(analysis);
  } catch (error) {
    next(error);
  }
});

export default router;
