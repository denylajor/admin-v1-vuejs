import { ref } from "vue";
import { clearMenuPermissions } from "./usePermission.js";

const sessionUser = ref(JSON.parse(localStorage.getItem("user-role") || null));

const token = ref(localStorage.getItem("token-user") || null);

export function useSessionUser() {
  return sessionUser;
}

export function useToken() {
  return token;
}

export function setSessionUser(user) {
  sessionUser.value = user;
  localStorage.setItem("user-role", JSON.stringify(user));
}

export function setToken(newToken) {
  token.value = newToken;
  localStorage.setItem("token-user", newToken);
}

export function clearSessionUser() {
  sessionUser.value = null;
  token.value = null;

  localStorage.removeItem("user-role");
  localStorage.removeItem("token-user");
  clearMenuPermissions();
}
