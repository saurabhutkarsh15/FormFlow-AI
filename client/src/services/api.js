const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Fetch health status from the backend server.
 */
export async function getHealthStatus() {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error(`Health check failed with status ${response.status}`);
  }

  return response.json();
}

/**
 * Send form questions and optional user context to POST /api/analyze.
 */
export async function analyzeFormQuestions({ questions, userContext, signal }) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        questions,
        userContext: userContext?.trim() ? userContext.trim() : undefined,
      }),
      signal,
    });
  } catch (err) {
    if (err.name === 'AbortError') {
      throw err;
    }
    throw new Error(
      'Unable to reach the FormFlow AI backend. Make sure the server is running.'
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    throw new Error(`Server returned an unexpected response (${response.status}).`);
  }

  if (!response.ok || data?.status === 'error') {
    const message =
      data?.error?.message || `Analysis failed with status ${response.status}.`;
    throw new Error(message);
  }

  return data;
}
