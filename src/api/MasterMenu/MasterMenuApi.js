import api from "../axios";

export const getAllMasterMenu = async () => {
  const response = await api.get(`/MasterMenu`);
  return response.data;
};

export const getMasterMenuById = async (id) => {
  const response = await api.get(`/MasterMenu/${id}`);
  return response.data;
};

export const createMasterMenu = async (data) => {
  const response = await api.post("/MasterMenu", data);
  return response.data;
};

export const updateMasterMenu = async (id, data) => {
  const response = await api.put(`/MasterMenu/${id}`, data);
  return response.data;
};

export const deleteMasterMenu = async (id) => {
  const response = await api.delete(`/MasterMenu/${id}`);
  return response.data;
};
