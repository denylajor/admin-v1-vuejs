import api from "../axios";

export const getAllMasterAtm = async () => {
  const response = await api.get("/MasterAtm");
  return response.data;
};

export const getMasterAtmById = async (id) => {
  const response = await api.get(`/MasterAtm/${id}`);
  return response.data;
};

export const createMasterAtm = async (data) => {
  const response = await api.post("/MasterAtm", data);
  return response.data;
};

export const updateMasterAtm = async (id, data) => {
  const response = await api.patch(`/MasterAtm/${id}`, data);
  return response.data;
};

export const deleteMasterAtm = async (id) => {
  const response = await api.delete(`/MasterAtm/${id}`);
  return response.data;
};
