import api from "../axios";

export const getPermissionMenu = async (id) => {
  const response = await api.get(`/Permission/${id}`);
  return response.data;
};

// export const getAllMenuByUser = async (id) => {
//   const response = await api.get(`/Permission/getAllMenuByUser/${id}`);
//   return response.data;
// };

export const getAllPermissionMenu = async (id) => {
  const response = await api.get(
    `/Permission/PermissionUserSetting/getAllPermissionMenu/${id}`,
  );
  return response.data;
};

export const updatePermissionUser = async (id, data) => {
  const response = await api.patch(
    `/Permission/PermissionUserSetting/updatePermissionUser/${id}`,
    data,
  );
  return response.data;
};
