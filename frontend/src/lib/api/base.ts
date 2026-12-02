const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

if (!rawApiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is not configured');
}

const API_ROOT = rawApiBaseUrl.replace(/\/$/, '');

export const API_BASE_URL = `${API_ROOT}/api`;
export { API_ROOT };
