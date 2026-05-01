import API_BASE_URL from './config';

const AUTH_URL = `${API_BASE_URL}/auth`;

const getToken = () => {
  const storedUser = localStorage.getItem('currentUser');
  if (!storedUser) return null;

  try {
    return JSON.parse(storedUser).token;
  } catch {
    return null;
  }
};

const authHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const registerUser = async (payload) => {
  const response = await fetch(`${AUTH_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Registration failed');
  }

  return data;
};

export const loginUser = async (payload) => {
  const response = await fetch(`${AUTH_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Login failed');
  }

  return data;
};

export const fetchCurrentUser = async () => {
  const response = await fetch(`${AUTH_URL}/me`, {
    headers: {
      ...authHeaders(),
    },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch profile');
  }

  return data;
};

export const saveUserLocation = async (latitude, longitude) => {
  const response = await fetch(`${AUTH_URL}/location`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: JSON.stringify({ latitude, longitude }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to save location');
  }

  return data;
};
