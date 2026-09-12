import api from "../axios";

export const getAllMasterUser = async () => {
  const response = await api.get("/MasterUser");
  return response.data;
};

export const getMasterUserById = async (id) => {
  const response = await api.get(`/MasterUser/getMasterUserById/${id}`);
  return response.data;
};

export const createMasterUser = async (data) => {
  const response = await api.post("/MasterUser/addUser", data);
  return response.data;
};

export const updateMasterUser = async (id, data) => {
  const response = await api.patch(`/MasterUser/updateUser/${id}`, data);
  return response.data;
};

export const isActiveUser = async (id, data) => {
  const response = await api.patch(`/MasterUser/isActive/${id}`, data);
  return response.data;
};
