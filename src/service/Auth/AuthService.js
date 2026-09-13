import { login } from "../../api/Auth/AuthApi";

export const AuthService = {
  async Login(username, password) {
    console.log(username + password);

    return await login(username, password);
  },
};
