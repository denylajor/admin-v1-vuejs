<script setup>
import "vue-toastification/dist/index.css";
import "datatables.net-bs5";
import "datatables.net-buttons-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css";
import "datatables.net-buttons-bs5/css/buttons.bootstrap5.min.css";
import "vue-multiselect/dist/vue-multiselect.css";
import "vue-toastification/dist/index.css";

import { useRoute } from "vue-router";
import Aside from "./aside/aside.vue";
import Navbar from "./navbar/navbar.vue";
import Footer from "./footer/footer.vue";
const route = useRoute();

const closeSidebar = () => {
  const wrapper = document.querySelector(".layout-wrapper");
  const html = document.documentElement;
  const body = document.body;

  wrapper?.classList.remove("layout-menu-expanded");
  html?.classList.remove("layout-menu-expanded");
  body?.classList.remove("layout-menu-expanded");
};
</script>

<template>
  <div class="layout-wrapper layout-content-navbar">
    <div class="layout-container">
      <!-- Sidebar -->
      <Aside />

      <div class="layout-page">
        <!-- Navbar -->
        <Navbar />

        <div class="content-wrapper">
          <div class="container-fluid flex-grow-1 container-p-y">
            <!-- HALAMAN BERUBAH DISINI -->
            <RouterView />
          </div>
          <!-- Footer -->
          <Footer />

          <div class="content-backdrop fade"></div>
        </div>
      </div>
    </div>

    <div class="layout-overlay layout-menu-toggle" @click="closeSidebar"></div>
  </div>
</template>
