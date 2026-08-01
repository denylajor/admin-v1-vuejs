import api from "../axios";

export const getMasterUnitKerja = async () => {
  const response = await api.get(`/UnitKerja`);
  return response.data;
};

export const getMasterUnitKerjaById = async (id) => {
  const response = await api.get(`/UnitKerja/UnitKerjaById/${id}`);
  return response.data;
};

export const createMasterUnitKerja = async (data) => {
  const response = await api.post(`/UnitKerja/AddUnitKerja`, data);
  return response.data;
};

export const deleteMasterUnitKerja = async (id) => {
  const response = await api.delete(`/UnitKerja/DeleteUnitKerja/${id}`);
  return response.data;
};

export const updateMasterUnitKerja = async (id, data) => {
  const response = await api.patch(`/UnitKerja/EditUnitKerja/${id}`, data);
  return response.data;
};
