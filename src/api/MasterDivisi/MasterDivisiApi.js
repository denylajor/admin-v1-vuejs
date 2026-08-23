import api from "../axios";

export const getAllDivisi = async () => {
  const response = await api.get(`/Divisi`);
  return response.data;
};

export const getDivisiById = async (id) => {
  const response = await api.get(`/Divisi/getDivisiById/${id}`);
  return response.data;
};
