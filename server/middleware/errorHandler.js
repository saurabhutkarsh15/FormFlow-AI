/**
 * Catch-all 404 handler for unmatched routes.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    status: 'error',
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found.`,
    },
  });
}

/**
 * Centralized Express error handler returning consistent structured JSON.
 * Intentionally avoids logging request bodies or personal user context.
 */
export function errorHandler(err, _req, res, _next) {
  if (err.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400)) {
    return res.status(400).json({
      status: 'error',
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON in request body.',
      },
    });
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      status: 'error',
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Request payload exceeds the allowed size limit.',
      },
    });
  }

  const statusCode = err.statusCode || err.status || 500;
  const code = err.code || (statusCode >= 500 ? 'INTERNAL_ERROR' : 'BAD_REQUEST');
  const message =
    statusCode >= 500 && process.env.NODE_ENV === 'production'
      ? 'An unexpected server error occurred.'
      : err.message || 'An unexpected error occurred.';

  if (statusCode >= 500) {
    console.error(`[Server Error] ${code}: ${err.message}`);
  }

  const payload = {
    status: 'error',
    error: {
      code,
      message,
    },
  };

  if (err.details !== undefined) {
    payload.error.details = err.details;
  }

  return res.status(statusCode).json(payload);
}
