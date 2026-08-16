import { getAllMasterMenu } from "../../api/MasterUser/MasterUserApi";

export const MasterUserService = {
  async loadDataMasterService() {
    const response = await getAllMasterMenu();
    return response.data;
  },
};
