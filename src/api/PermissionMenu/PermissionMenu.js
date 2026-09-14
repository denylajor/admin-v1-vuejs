import api from "../axios";

export const getPermissionMenu = async (id) => {
  const response = await api.get(`/Permission/${id}`);
  return response.data;
};

export const getAllMenuByUser = async (id) => {
  const response = await api.get(`/Permission/getAllMenuByUser/${id}`);
  return response.data;
};

export const PermissionUserSetting = async () => {
  const response = await api.get(
    `/Permission/PermissionUserSetting/getAllPermissionMenu`,
  );
  return response.data;
};
