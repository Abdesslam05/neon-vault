import api, { withAuth } from './api';

export const list = async (token) => {
  const { data } = await api.get('/api/vault', withAuth(token));
  return data;
};

export const trash = async (token) => {
  const { data } = await api.get('/api/vault/trash', withAuth(token));
  return data;
};

export const create = async (payload, token) => {
  const { data } = await api.post('/api/vault', payload, withAuth(token));
  return data;
};

export const update = async (id, payload, token) => {
  const { data } = await api.put(`/api/vault/${id}`, payload, withAuth(token));
  return data;
};

export const softDelete = async (id, token) => {
  const { data } = await api.delete(`/api/vault/${id}`, withAuth(token));
  return data;
};

export const restore = async (id, token) => {
  const { data } = await api.post(`/api/vault/${id}/restore`, {}, withAuth(token));
  return data;
};

export const hardDelete = async (id, token) => {
  const { data } = await api.delete(`/api/vault/${id}/hard`, withAuth(token));
  return data;
};

export const reveal = async (id, token) => {
  const { data } = await api.get(`/api/vault/${id}/password`, withAuth(token));
  return data.password;
};
