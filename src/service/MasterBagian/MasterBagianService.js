import {
  getAllBagian,
  getMasterBagianById,
  updateMasterBagian,
  addMasterBagian,
  deleteMasterBagian,
} from "../../api/MasterBagian/MasterBagianApi.js";
import { getAllDivisi } from "../../api/MasterDivisi/MasterDivisiApi.js";

export const MasterBagianService = {
  async getAllBagian() {
    const [responseBagian, responseDivisi] = await Promise.all([
      getAllBagian(),
      getAllDivisi(),
    ]);

    return {
      dataBagian: responseBagian.data,
      dataDivisi: [
        {
          id_divisi: 0,
          nama_divisi: "-",
        },
        ...responseDivisi.data,
      ],
    };
  },

  async getEditData(id) {
    return await getMasterBagianById(id);
  },

  async submitAddorEdit(idBagian, data) {
    if (idBagian) {
      return await updateMasterBagian(idBagian, data);
    }
    return await addMasterBagian(data);
  },

  async deleteData(id) {
    return await deleteMasterBagian(id);
  },
};
