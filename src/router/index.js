import { createRouter, createWebHistory } from "vue-router";
import Auth from "../modules/Auth/Auth.vue";
import DefaultLayout from "../layouts/default-layout.vue";
import Dashboard from "../modules/Dashboard/Dashboard.vue";
import MasterData from "../modules/MasterData/MasterData.vue";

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
        path: "MasterData",
        name: "MasterData",
        component: MasterData,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = sessionStorage.getItem("token");

  if (to.meta.requiresAuth && !token) {
    return next("/CRO/Auth");
  }

  if (to.meta.guest && token) {
    return next("/CRO/Dashboard");
  }

  next();
});

export default router;
