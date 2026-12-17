import {
  getAllMasterAtm,
  getMasterAtmById,
  createMasterAtm,
  updateMasterAtm,
  deleteMasterAtm,
} from "../../api/MasterAtm/MasterAtmApi.js";

export const MasterAtmService = {
  async loadData() {
    const response = await getAllMasterAtm();
    return response.data || [];
  },

  async getEditData(id) {
    const response = await getMasterAtmById(id);
    return {
      id: response.data?.id_atm ?? id,
      nama: response.data?.nama ?? "",
    };
  },

  async submitAddorEdit(id, data) {
    if (id) {
      return await updateMasterAtm(id, data);
    }
    return await createMasterAtm(data);
  },

  async deleteData(id) {
    return await deleteMasterAtm(id);
  },
};
