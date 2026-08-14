import { createRouter, createWebHistory } from "vue-router";
import Auth from "../modules/Auth/Auth.vue";
import DefaultLayout from "../layouts/default-layout.vue";
import Dashboard from "../modules/Dashboard/Dashboard.vue";
import MasterMenu from "../modules/MasterMenu/MasterMenu.vue";
import MasterUnitKerja from "../modules/MasterUnitKerja/MasterUnitKerja.vue";
import MasterDivisi from "../modules/MasterDivisi/MasterDivisi.vue";
import PermissionUser from "../modules/PermissionUser/PermissionUser.vue";
import NotFound from "../modules/NotFound/NotFound.vue";
import { useToken } from "../composables/useSessionUser.js";
import MasterUser from "../modules/MasterUser/MasterUser.vue";

const routes = [
  {
    path: "/",
    redirect: "/CRO/Dashboard",
  },
  {
    path: "/CRO/Auth",
    name: "Auth",
    component: Auth,
    meta: {
      guest: true,
    },
  },
  {
    path: "/CRO/",
    redirect: "/CRO/Dashboard",
    component: DefaultLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: "Dashboard",
        name: "Dashboard",
        component: Dashboard,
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

router.beforeEach((to, from) => {
  const token = useToken().value;

  if (to.meta.requiresAuth && !token) {
    return "/CRO/Auth";
  }

  if (to.meta.guest && token) {
    return "/CRO/Dashboard";
  }

  return true;
});

export default router;
