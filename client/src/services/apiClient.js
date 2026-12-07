/**
 * Centralized API Client
 * Automatically prepends VITE_API_BASE_URL (defaults to /api/v1)
 */

export const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

class ApiClientError extends Error {
  constructor(message, statusCode, code, details) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

// The API host sleeps when idle; while it cold-starts the proxy answers with an HTML
// placeholder (2xx, not JSON) or 502/503/504, and our own 503s mean the DB isn't connected
// yet. None of these ran the request, so retrying is safe — even for POSTs.
const RETRY_DELAYS_MS = [1500, 3000, 5000, 8000];
const RETRYABLE_STATUS = new Set([502, 503, 504]);
const isRetryable = (error) => error.code === 'UNEXPECTED_RESPONSE' || RETRYABLE_STATUS.has(error.statusCode);

export const request = async (endpoint, options = {}) => {
  for (let attempt = 0; ; attempt++) {
    try {
      return await requestOnce(endpoint, options);
    } catch (error) {
      if (attempt >= RETRY_DELAYS_MS.length || !isRetryable(error)) throw error;
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
    }
  }
};

const requestOnce = async (endpoint, options = {}) => {
  const url = `${BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const config = {
    ...options,
    headers,
    // Send the HttpOnly admin_session cookie when the API is on another origin
    // (e.g. site on domain.com, API on api.domain.com). Server CORS allows credentials
    // only for CLIENT_ORIGIN.
    credentials: 'include'
  };

  try {
    const response = await fetch(url, config);
    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');
    const payload = isJson ? await response.json() : await response.text();

    // A 2xx that isn't JSON means we reached something other than the API (e.g. a hosting
    // placeholder page). Treat it as a failure rather than a silent "success".
    if (response.ok && !isJson && response.status !== 204) {
      throw new ApiClientError('The service is temporarily unavailable. Please try again shortly.', response.status, 'UNEXPECTED_RESPONSE', null);
    }

    if (!response.ok) {
      const errorMessage = payload?.error?.message || payload?.message || `Request failed with status ${response.status}`;
      const errorCode = payload?.error?.code || 'API_ERROR';
      const errorDetails = payload?.error?.details || null;
      throw new ApiClientError(errorMessage, response.status, errorCode, errorDetails);
    }

    return payload;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }
    throw new ApiClientError(
      error.message || 'Network request failed',
      0,
      'NETWORK_ERROR',
      null
    );
  }
};

export const apiClient = {
  get: (endpoint, options) => request(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options) => request(endpoint, { ...options, method: 'POST', body: JSON.stringify(body) }),
  put: (endpoint, body, options) => request(endpoint, { ...options, method: 'PUT', body: JSON.stringify(body) }),
  patch: (endpoint, body, options) => request(endpoint, { ...options, method: 'PATCH', body: JSON.stringify(body) }),
  delete: (endpoint, options) => request(endpoint, { ...options, method: 'DELETE' })
};
