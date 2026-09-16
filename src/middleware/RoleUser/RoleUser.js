import { useSessionUser } from "../../composables/useSessionUser.js";

export const RoleUser = {
  async cekPermissionMenu(urlMenu) {
    const user = useSessionUser();
    console.log(user.value.id_jabatan);
    console.log(urlMenu);
  },
};
