import { Router } from 'express';

const router = Router();

/**
 * Basic health-check endpoint to confirm the server is running.
 * GET /api/health
 */
router.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'FormFlow AI',
    message: 'Backend server is running',
    timestamp: new Date().toISOString(),
  });
});

export default router;
