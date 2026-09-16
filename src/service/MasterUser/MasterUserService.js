import { getAllMasterJabatan } from "../../api/MasterJabatan/MasterJabatanApi";
import { getMasterUnitKerja } from "../../api/MasterUnitKerja/MasterUnitKerjaApi";
import {
  addMasterUser,
  cekUsername,
  deleteUser,
  getAllMasterUser,
  getMasterUserById,
  isActiveUser,
  updateMasterUser,
} from "../../api/MasterUser/MasterUserApi";

export const MasterUserService = {
  async loadDataMasterUserService() {
    const [responseMasterUser, responseJabatan, responseUker] =
      await Promise.all([
        getAllMasterUser(),
        getAllMasterJabatan(),
        getMasterUnitKerja(),
      ]);
    return {
      dataUser: responseMasterUser.data,
      dataJabatan: responseJabatan.data,
      dataUker: responseUker.data,
    };
  },

  async getEditData(id) {
    return await getMasterUserById(id);
  },

  async submitAddorEdit(idUser, data) {
    if (idUser) {
      return await updateMasterUser(idUser, data);
    }

    return await addMasterUser(data);
  },

  async cekUsername(username) {
    return await cekUsername(username);
  },

  async deleteUser(id) {
    return await deleteUser(id);
  },

  async isActiveUser(id, flag, data) {
    return await isActiveUser(id, data);
  },
};
