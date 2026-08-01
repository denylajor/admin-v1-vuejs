import api from "../axios";

export const getPermissionMenu = async (id) => {
  const response = await api.get(`/Permission/${id}`);
  return response.data;
};
