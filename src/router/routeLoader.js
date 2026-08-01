import router from "./index";
import { getComponent } from "./dynamicRoutes";
import { getPermissionMenu } from "../api/PermissionMenu/PermissionMenu";
import { useSessionUser } from "../composables/useSessionUser";

export async function loadDynamicRoutes() {
  try {
    const user = useSessionUser();

    const response = await getPermissionMenu(user.value.id_jabatan);

    // response dari API
    const menus = response.data.data;

    menus.forEach((menu) => {
      // Parent Menu
      if (menu.url_menu === "#") return;

      // Tidak punya permission
      if (menu.perm_view !== 1) return;

      // Route sudah ada
      if (router.hasRoute(menu.nama_menu)) return;

      const component = getComponent(menu.url_menu);

      if (!component) {
        console.error(`Component tidak ditemukan : ${menu.url_menu}`);
        return;
      }

      router.addRoute("MainLayout", {
        path: menu.url_menu.replace("CRO/", ""),
        name: menu.nama_menu,
        component,

        meta: {
          permission: menu,
        },
      });
    });
  } catch (err) {
    console.error(err);
  }
}
