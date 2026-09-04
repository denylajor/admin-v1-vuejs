import api from "../axios";

export const getAllBagian = async () => {
  const response = await api.get(`/Bagian`);
  return response.data;
};

export const getMasterBagianById = async (id) => {
  const response = await api.get(`/Bagian/getBagianById/${id}`);
  return response.data;
};

export const addMasterBagian = async (data) => {
  const response = await api.post("/Bagian/addBagian", data);
  return response.data;
};

export const updateMasterBagian = async (id, data) => {
  const response = await api.patch(`/Bagian/updateBagian/${id}`, data);
  return response.data;
};

export const deleteMasterBagian = async (id) => {
  const response = await api.delete(`/Bagian/deleteBagian/${id}`);
  return response.data;
};
