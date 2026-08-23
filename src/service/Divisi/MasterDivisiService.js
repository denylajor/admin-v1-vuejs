import {
  getAllDivisi,
  getDivisiById,
} from "../../api/MasterDivisi/MasterDivisiApi";

export const MasterDivisiService = {
  async getAllDivisi() {
    return await getAllDivisi();
  },

  async getEditData(id) {
    return await getDivisiById(id);
  },
};
