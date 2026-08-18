import {
  getAllMasterMenu,
  isActiveUser,
} from "../../api/MasterUser/MasterUserApi";

export const MasterUserService = {
  async loadDataMasterService() {
    const response = await getAllMasterMenu();
    return response.data;
  },

  async isActiveUser(id, flag, data) {
    return await isActiveUser(id, data);
  },
};
