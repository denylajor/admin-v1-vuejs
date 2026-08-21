import {
  addGroupUker,
  getAllGroupUker,
} from "../../api/GroupUker/GroupUkerApi";

export const GroupUkerService = {
  async loadDataGroupUker() {
    return await getAllGroupUker();
  },

  async submitAddorEdit(idGroupUker, data) {
    if (idGroupUker) {
      //
    }
    return await addGroupUker(data);
  },
};
