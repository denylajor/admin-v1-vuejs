import {
  addGroupUker,
  deleteGroupUker,
  getAllGroupUker,
  getGroupUkerbyId,
  updatedGroupUker,
} from "../../api/MasterGroupUker/MasterGroupUkerApi.js";

export const GroupUkerService = {
  async loadDataGroupUker() {
    return await getAllGroupUker();
  },

  async getEditData(id) {
    return await getGroupUkerbyId(id);
  },

  async submitAddorEdit(idGroupUker, data) {
    if (idGroupUker) {
      return await updatedGroupUker(idGroupUker, data);
    }
    return await addGroupUker(data);
  },

  async deleteGroupUker(id) {
    return await deleteGroupUker(id);
  },
};
