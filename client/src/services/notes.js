import api, { withAuth } from './api';

export const list = async (token) => {
  const { data } = await api.get('/api/notes', withAuth(token));
  return data;
};

export const create = async (payload, token) => {
  const { data } = await api.post('/api/notes', payload, withAuth(token));
  return data;
};

export const trash = async (token) => {
  const { data } = await api.get('/api/notes/trash', withAuth(token));
  return data;
};

export const update = async (id, payload, token) => {
  const { data } = await api.put(`/api/notes/${id}`, payload, withAuth(token));
  return data;
};

export const softDelete = async (id, token) => {
  const { data } = await api.delete(`/api/notes/${id}`, withAuth(token));
  return data;
};

export const restore = async (id, token) => {
  const { data } = await api.post(`/api/notes/${id}/restore`, {}, withAuth(token));
  return data;
};

export const hardDelete = async (id, token) => {
  const { data } = await api.delete(`/api/notes/${id}/hard`, withAuth(token));
  return data;
};

export const content = async (id, token) => {
  const { data } = await api.get(`/api/notes/${id}/content`, withAuth(token));
  return data.content;
};
