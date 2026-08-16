import api from "../axios";

export const getAllMasterMenu = async () => {
  const response = await api.get("/MasterUser");
  return response.data;
};
