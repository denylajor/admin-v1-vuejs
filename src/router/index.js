import { createRouter, createWebHistory } from "vue-router";
import Auth from "../modules/Auth/Auth.vue";
import DefaultLayout from "../layouts/default-layout.vue";
import Dashboard from "../modules/Dashboard/Dashboard.vue";
import MasterData from "../modules/MasterData/MasterData.vue";

const routes = [
  {
    path: "/CRO/Auth",
    name: "Auth",
    component: Auth,
  },
  {
    path: "/CRO/",
    name: "/CRO/",
    component: DefaultLayout,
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

export default router;
