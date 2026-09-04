import {
  createDivisi,
  deleteDivisi,
  getAllDivisi,
  getDivisiById,
  updateDivisi,
} from "../../api/MasterDivisi/MasterDivisiApi";

export const MasterDivisiService = {
  async getAllDivisi() {
    return await getAllDivisi();
  },

  async getEditData(id) {
    return await getDivisiById(id);
  },

  async submitAddorEdit(id, data) {
    if (id) {
      return await updateDivisi(id, data);
    }

    return await createDivisi(data);
  },

  async deleteDivisi(id) {
    return await deleteDivisi(id);
  },
};
