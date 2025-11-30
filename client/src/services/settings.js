import api, { withAuth } from './api';

export const getSettings = async (token) => {
  const { data } = await api.get('/api/settings', withAuth(token));
  return data;
};

export const updateSettings = async (payload, token) => {
  const { data } = await api.put('/api/settings', payload, withAuth(token));
  return data;
};

export const changeMasterPassword = async (payload, token) => {
  const { data } = await api.post('/api/settings/master-password', payload, withAuth(token));
  return data;
};

export const strength = async (password) => {
  const { data } = await api.post('/api/settings/strength', { password });
  return data;
};
