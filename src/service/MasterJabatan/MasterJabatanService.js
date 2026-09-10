import { getAllBagian } from "../../api/MasterBagian/MasterBagianApi";
import {
  createMasterJabatan,
  deleteMasterJabatan,
  getAllMasterJabatan,
  getMasterJabatanById,
  updateMasterJabatan,
} from "../../api/MasterJabatan/MasterJabatanApi";

export const MasterJabatanService = {
  async loadDataMasterJabatan() {
    const [responseMasterBagian, responseMasterJabatan] = await Promise.all([
      getAllBagian(),
      getAllMasterJabatan(),
    ]);

    return {
      dataBagian: responseMasterBagian.data,
      dataJabatan: responseMasterJabatan.data,
    };
  },

  async getEditData(id) {
    return await getMasterJabatanById(id);
  },

  async submitAddorEdit(idJabatan, data) {
    if (idJabatan) {
      return await updateMasterJabatan(idJabatan, data);
    }

    return await createMasterJabatan(data);
  },

  async deleteData(id) {
    return await deleteMasterJabatan(id);
  },
};
