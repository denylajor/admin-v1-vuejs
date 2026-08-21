import api from "../axios";

export const getAllGroupUker = async () => {
  const response = await api.get(`/GroupUker`);
  return response.data;
};

export const addGroupUker = async (data) => {
  const response = await api.post("/GroupUker/addGroupUker", data);
  return response.data;
};
