const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data?.message || 'Request failed';
    throw new Error(message);
  }

  return data;
};

export const fetchPortalData = () => request('/data');

export const submitContact = (payload) =>
  request('/contact', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

export const submitFeedback = (payload) =>
  request('/feedback', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

export const createAnalyticsEvent = (payload) =>
  request('/analytics', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

