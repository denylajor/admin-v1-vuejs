import {
  getMasterUnitKerja,
  getMasterUnitKerjaById,
} from "../../api/MasterUnitKerja/MasterUnitKerjaApi";

export const MasterUnitkerjaService = {
  async loadDataMasterUnitkerja() {
    return await getMasterUnitKerja();
  },

  async getEditData(id) {
    const response = await getMasterUnitKerjaById(id);

    return {
      idUnitKerja: response.data.id_unitkerja,
      kodeUker: response.data.kode_unitkerja,
      namaUnitKerja: response.data.nama_unitkerja,
      groupUnitKerja: response.data.group_unitkerja,
    };
  },
};
