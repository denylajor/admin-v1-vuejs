import {
  getAllPermissionMenu,
  updatePermissionUser,
} from "../../api/PermissionMenu/PermissionMenuApi";

export const PermissionUserService = {
  async PermissionUserSetting(idJabatan) {
    return await getAllPermissionMenu(idJabatan);
  },

  async updatePermissionUser(idJabatan, data) {
    return await updatePermissionUser(idJabatan, data);
  },
};
