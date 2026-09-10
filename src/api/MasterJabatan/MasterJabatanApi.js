import api from "../axios";

export const getAllMasterJabatan = async () => {
  const response = await api.get(`/Jabatan`);
  return response.data;
};

export const getMasterJabatanById = async (id) => {
  const response = await api.get(`/Jabatan/getJabatanById/${id}`);
  return response.data;
};

export const createMasterJabatan = async (data) => {
  const response = await api.post("/Jabatan/addJabatan", data);
  return response.data;
};

export const updateMasterJabatan = async (id, data) => {
  const response = await api.patch(`/Jabatan/updateJabatan/${id}`, data);
  return response.data;
};

export const deleteMasterJabatan = async (id) => {
  const response = await api.delete(`/Jabatan/deleteJabatan/${id}`);
  return response.data;
};
