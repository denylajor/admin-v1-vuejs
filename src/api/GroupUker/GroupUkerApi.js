import api from "../axios";

export const getAllGroupUker = async () => {
  const response = await api.get(`/GroupUker`);
  return response.data;
};

export const addGroupUker = async (data) => {
  const response = await api.post("/GroupUker/addGroupUker", data);
  return response.data;
};

export const getGroupUkerbyId = async (id) => {
  const response = await api.get(`/GroupUker/getGroupUkerbyId/${id}`);
  return response.data;
};

export const updatedGroupUker = async (id, data) => {
  const response = await api.patch(`/GroupUker/updatedGroupUker/${id}`, data);
  return response.data;
};

export const deleteGroupUker = async (id) => {
  const response = await api.delete(`/GroupUker/deleteGroupUker/${id}`);
  return response.data;
};
