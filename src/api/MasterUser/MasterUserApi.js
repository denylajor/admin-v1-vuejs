import api from "../axios";

export const getAllMasterUser = async () => {
  const response = await api.get("/MasterUser");
  return response.data;
};

export const getMasterUserById = async (id) => {
  const response = await api.get(`/MasterUser/getMasterUserById/${id}`);
  return response.data;
};

export const addMasterUser = async (data) => {
  const response = await api.post("/MasterUser/addMasterUser", data);
  return response.data;
};

export const updateMasterUser = async (id, data) => {
  const response = await api.patch(`/MasterUser/updateMasterUser/${id}`, data);
  return response.data;
};

export const cekUsername = async (username) => {
  const response = await api.get(`/MasterUser/cekUsername/${username}`);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(`/MasterUser/deleteUser/${id}`);
  return response.data;
};

export const isActiveUser = async (id, data) => {
  const response = await api.patch(`/MasterUser/isActive/${id}`, data);
  return response.data;
};
