import { getAllGroupUker } from "../../api/MasterGroupUker/MasterGroupUkerApi";
import {
  createMasterUnitKerja,
  deleteMasterUnitKerja,
  getMasterUnitKerja,
  getMasterUnitKerjaById,
  updateMasterUnitKerja,
} from "../../api/MasterUnitKerja/MasterUnitKerjaApi";

export const MasterUnitkerjaService = {
  async loadDataMasterUnitkerja() {
    const [responseMasterUker, responseGroupUker] = await Promise.all([
      getMasterUnitKerja(),
      getAllGroupUker(),
    ]);
    return {
      dataMasterUker: responseMasterUker.data,
      dataGroupUker: responseGroupUker.data,
    };
  },

  async submitAddorEdit(id, data) {
    if (id) {
      return await updateMasterUnitKerja(id, data);
    }

    return await createMasterUnitKerja(data);
  },

  async getEditData(id) {
    const response = await getMasterUnitKerjaById(id);

    return {
      idUnitKerja: response.data.id_unitkerja,
      kodeUker: response.data.kode_unitkerja,
      namaUnitKerja: response.data.nama_unitkerja,
      namaGroupUker: response.data.nama_groupuker,
      groupUnitKerja: response.data.id_groupuker,
    };
  },

  async deleteMasterUnitkerja(id) {
    return await deleteMasterUnitKerja(id);
  },
};
