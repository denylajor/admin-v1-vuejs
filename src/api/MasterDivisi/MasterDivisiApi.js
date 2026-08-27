import api from "../axios";

export const getAllDivisi = async () => {
  const response = await api.get(`/Divisi`);
  return response.data;
};

export const getDivisiById = async (id) => {
  const response = await api.get(`/Divisi/getDivisiById/${id}`);
  return response.data;
};

export const createDivisi = async (data) => {
  const response = await api.post(`/Divisi/createDivisi`, data);
  return response.data;
};

export const updateDivisi = async (id, data) => {
  const response = await api.patch(`/Divisi/updateDivisi/${id}`, data);
  return response.data;
};

export const deleteDivisi = async (id) => {
  const response = await api.delete(`/Divisi/deleteDivisi/${id}`);
  return response.data;
};
