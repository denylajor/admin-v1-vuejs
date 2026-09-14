import {
  getAllMenuByUser,
  PermissionUserSetting,
} from "../../api/PermissionMenu/PermissionMenu";

export const PermissionUserService = {
  async PermissionUserSetting(idJabatan) {
    const [resPermissionUser, resgetAllMenuByUser] = await Promise.all([
      PermissionUserSetting(),
      getAllMenuByUser(idJabatan),
    ]);
    return {
      dataAllMenuByUser: resgetAllMenuByUser,
      dataPermissionUser: resPermissionUser,
    };
  },
};
