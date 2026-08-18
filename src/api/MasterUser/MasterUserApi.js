import api from "../axios";

export const getAllMasterMenu = async () => {
  const response = await api.get("/MasterUser");
  return response.data;
};

export const isActiveUser = async (id, data) => {
  const response = await api.patch(`/MasterUser/isActive/${id}`, data);
  return response.data;
};
