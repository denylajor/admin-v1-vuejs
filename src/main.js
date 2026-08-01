import { createApp } from "vue";

import App from "./App.vue";
import router from "./router/index.js";
import Toast from "vue-toastification";

const ModernLoading = () => import("./components/Loading/ModernLoading.vue");
const ButtonLoading = () => import("./components/Button/ButtonLoading.vue");

const app = createApp(App);

app.component("ModernLoading", ModernLoading);
app.component("ButtonLoading", ButtonLoading);

app
  .use(router)
  .use(Toast, {
    position: "top-right",
    timeout: 3000,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    newestOnTop: true,
  })
  .mount("#app");
