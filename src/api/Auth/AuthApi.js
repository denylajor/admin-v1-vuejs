import api from "../axios";

export const login = async (username, password) => {
  const response = await api.post("/Auth/Login", {
    username: username,
    password: password,
  });
  return response.data;
};
