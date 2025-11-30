import api, { withAuth } from './api';

export const register = async (payload) => {
  const { data } = await api.post('/api/auth/register', payload);
  return data;
};

export const login = async (payload) => {
  const { data } = await api.post('/api/auth/login', payload);
  return data;
};

export const me = async (token) => {
  const { data } = await api.get('/api/auth/me', withAuth(token));
  return data;
};

export const enable2fa = async (token) => {
  const { data } = await api.post('/api/auth/enable-2fa', {}, withAuth(token));
  return data;
};

export const verify2fa = async (token, payload) => {
  const { data } = await api.post('/api/auth/verify-2fa', payload, withAuth(token));
  return data;
};

export const strength = async (password) => {
  const { data } = await api.post('/api/auth/strength', { password });
  return data;
};
