import api from "../axios";

export const getAllMasterMenu = async () => {
  const response = await api.get(`/MasterMenu`);
  return response.data;
};

export const getParentMenu = async () => {
  const response = await api.get(`/MasterMenu/getParentMenu`);
  return response.data;
};

export const getMasterMenuById = async (id) => {
  const response = await api.get(`/MasterMenu/getMenuById/${id}`);
  return response.data;
};

export const createMasterMenu = async (data) => {
  const response = await api.post("/MasterMenu/addMenu", data);
  return response.data;
};

export const updateMasterMenu = async (id, data) => {
  const response = await api.patch(`/MasterMenu/updateMenu/${id}`, data);
  return response.data;
};

export const deleteMasterMenu = async (id) => {
  const response = await api.delete(`/MasterMenu/deleteMenu/${id}`);
  return response.data;
};
