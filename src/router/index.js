import { createRouter, createWebHistory } from "vue-router";
import Auth from "../modules/Auth/Auth.vue";
import DefaultLayout from "../layouts/default-layout.vue";
import Dashboard from "../modules/Dashboard/Dashboard.vue";
import Profile from "../modules/Profile/Profile.vue";
import MasterMenu from "../modules/MasterMenu/MasterMenu.vue";
import MasterUnitKerja from "../modules/MasterUnitKerja/MasterUnitKerja.vue";
import MasterDivisi from "../modules/MasterDivisi/MasterDivisi.vue";
import PermissionUser from "../modules/PermissionUser/PermissionUser.vue";
import NotFound from "../modules/NotFound/NotFound.vue";
import { useToken } from "../composables/useSessionUser.js";
import {
  ensureMenuPermissions,
  hasViewPermission,
} from "../composables/usePermission.js";
import MasterUser from "../modules/MasterUser/MasterUser.vue";
import Groupuker from "../modules/MasterGroupuker/MasterGroupuker.vue";
import MasterBagian from "../modules/MasterBagian/MasterBagian.vue";
import MasterJabatan from "../modules/MasterJabatan/MasterJabatan.vue";
import SettingPermission from "../modules/PermissionUser/SettingPermission/SettingPermission.vue";

const routes = [
  {
    path: "/",
    redirect: "/admin-v1/Dashboard",
  },
  {
    path: "/admin-v1/Auth",
    name: "Auth",
    component: Auth,
    meta: {
      guest: true,
    },
  },
  {
    path: "/admin-v1/",
    redirect: "/admin-v1/Dashboard",
    component: DefaultLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: "Dashboard",
        name: "Dashboard",
        component: Dashboard,
        meta: {
          skipPermission: true,
        },
      },
      {
        path: "Profile",
        name: "Profile",
        component: Profile,
        meta: {
          skipPermission: true,
        },
      },
      {
        path: "MasterGroupUnitkerja",
        name: "MasterGroupUnitkerja",
        component: Groupuker,
      },
      {
        path: "MasterMenu",
        name: "MasterMenu",
        component: MasterMenu,
      },
      {
        path: "PermissionUser",
        name: "PermissionUser",
        component: PermissionUser,
      },
      {
        path: "PermissionUser/SettingPermission/:id/:flag",
        name: "SettingPermissionUser",
        component: SettingPermission,
        meta: {
          permissionUrl: "/admin-v1/PermissionUser",
        },
      },
      {
        path: "MasterUser",
        name: "MasterUser",
        component: MasterUser,
      },
      {
        path: "MasterUnitKerja",
        name: "MasterUnitKerja",
        component: MasterUnitKerja,
      },
      {
        path: "MasterDivisi",
        name: "MasterDivisi",
        component: MasterDivisi,
      },
      {
        path: "MasterBagian",
        name: "MasterBagian",
        component: MasterBagian,
      },
      {
        path: "MasterJabatan",
        name: "MasterJabatan",
        component: MasterJabatan,
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to) => {
  const token = useToken().value;

  if (to.meta.requiresAuth && !token) {
    return "/admin-v1/Auth";
  }

  if (to.meta.guest && token) {
    return "/admin-v1/Dashboard";
  }

  if (to.meta.requiresAuth && token && !to.meta.skipPermission) {
    await ensureMenuPermissions();
    const targetUrl = to.meta.permissionUrl || to.path;
    if (!hasViewPermission(targetUrl)) {
      return {
        name: "NotFound",
        params: { pathMatch: to.path.split("/").filter(Boolean) },
      };
    }
  }

  return true;
});

export default router;
