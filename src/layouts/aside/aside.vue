<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import { getPermissionMenu } from "../../api/PermissionMenu/PermissionMenuApi.js";
import swal from "../../components/Swal/swal";
import {
  clearSessionUser,
  useSessionUser,
} from "../../composables/useSessionUser.js";

const route = useRoute();
const router = useRouter();
const toast = useToast();
const user = useSessionUser();
const activeItem = ref(route.path);
const openMenus = ref([]);

const parentMenu = ref([]);

const loadMenu = async () => {
  const response = await getPermissionMenu(user.value.id_jabatan);

  parentMenu.value = response.data.filter((menu) => menu.url_menu === "#");

  activeItem.value = route.path;

  parentMenu.value.forEach((parent) => {
    if (parent.children?.some((child) => child.url_menu === route.path)) {
      if (!openMenus.value.includes(parent.id_menu)) {
        openMenus.value.push(parent.id_menu);
      }
    }
  });
};

const setActive = (item, parentId) => {
  activeItem.value = item;

  if (!openMenus.value.includes(parentId)) {
    openMenus.value.push(parentId);
  }

  if (window.innerWidth < 1200) {
    closeMobileSidebar();
  }
};

const closeMobileSidebar = () => {
  const wrapper = document.querySelector(".layout-wrapper");
  const html = document.documentElement;
  const body = document.body;
  if (wrapper) wrapper.classList.remove("layout-menu-expanded");
  if (html) html.classList.remove("layout-menu-expanded");
  if (body) body.classList.remove("layout-menu-expanded");
};

const toggleSubmenu = (menuKey) => {
  if (openMenus.value.includes(menuKey)) {
    openMenus.value = openMenus.value.filter((k) => k !== menuKey);
  } else {
    openMenus.value.push(menuKey);
  }
};

const isOpen = (menuKey) => {
  return openMenus.value.includes(menuKey);
};

watch(
  () => route.path,
  (newPath) => {
    activeItem.value = newPath;
    parentMenu.value.forEach((parent) => {
      if (parent.children?.some((child) => child.url_menu === newPath)) {
        if (!openMenus.value.includes(parent.id_menu)) {
          openMenus.value.push(parent.id_menu);
        }
      }
    });
  },
  { immediate: true },
);

const handleLogout = async () => {
  const result = await swal.fire({
    title: "Logout?",
    text: "Apakah anda yakin ingin keluar dari  aplikasi ?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, Logout",
    cancelButtonText: "Batal",
  });

  if (result.isConfirmed) {
    clearSessionUser();
    toast.success("Logout Berhasil! Sampai jumpa . . .");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    router.push("/admin-v1/Auth");
  }
};

onMounted(() => {
  loadMenu();
});
</script>

<template>
  <aside id="layout-menu" class="layout-menu menu-vertical menu bg-menu-theme">
    <!-- Brand Logo & Header -->
    <div
      class="app-brand demo d-flex align-items-center justify-content-center"
    >
      <a
        href="/admin-v1/Dashboard"
        class="app-brand-link d-flex align-items-center justify-content-center text-decoration-none"
      >
        <div class="bgi-logo-wrapper">
          <img
            src="/assets/img/logo/logo_bgi.png"
            alt="BGI Logo"
            style="height: 60px; width: auto"
          />
        </div>
        <!-- <span class="bgi-badge-cro">BGI CRO</span> -->
      </a>

      <a
        href="javascript:void(0);"
        class="layout-menu-toggle menu-link text-large ms-auto d-block d-xl-none text-white"
        @click.prevent="closeMobileSidebar"
      >
        <i class="bx bx-chevron-left bx-sm align-middle"></i>
      </a>
    </div>

    <!-- Divider Line under the logo -->
    <div class="bgi-brand-divider"></div>

    <div class="menu-inner-shadow"></div>

    <ul class="menu-inner py-2">
      <li
        class="menu-item"
        :class="{ active: activeItem === '/admin-v1/Dashboard' }"
      >
        <RouterLink
          to="/admin-v1/Dashboard"
          @click="setActive('/admin-v1/Dashboard')"
          class="menu-link d-flex justify-content-between align-items-center"
        >
          <div class="d-flex align-items-center">
            <i class="menu-icon tf-icons bx bx-home"></i>
            <div>Dashboard</div>
          </div>
          <span
            class="badge bg-danger rounded-pill px-2 py-1"
            style="font-size: 0.68rem"
            >Live</span
          >
        </RouterLink>
      </li>

      <li class="menu-header small text-uppercase">
        <span class="menu-header-text">Menu</span>
      </li>

      <li
        v-for="pMenu in parentMenu"
        :key="pMenu.id_menu"
        class="menu-item"
        :class="{ open: isOpen(pMenu.id_menu) }"
      >
        <a
          href="javascript:void(0)"
          class="menu-link d-flex justify-content-between align-items-center pe-3"
          @click.prevent="toggleSubmenu(pMenu.id_menu)"
        >
          <div class="d-flex align-items-center">
            <i class="menu-icon tf-icons bx bx-folder"></i>
            <div>{{ pMenu.nama_menu }}</div>
          </div>
          <i
            class="bx fs-5"
            :class="
              isOpen(pMenu.id_menu) ? 'bx-chevron-down' : 'bx-chevron-right'
            "
          ></i>
        </a>

        <ul class="menu-sub">
          <li
            v-for="cMenu in pMenu.children"
            :key="cMenu.id_menu"
            class="menu-item"
            :class="{ active: activeItem === cMenu.url_menu }"
          >
            <RouterLink
              :to="cMenu.url_menu"
              class="menu-link"
              @click="setActive(cMenu.url_menu, pMenu.id_menu)"
            >
              <div>{{ cMenu.nama_menu }}</div>
            </RouterLink>
          </li>
        </ul>
      </li>

      <li class="menu-header small text-uppercase">
        <span class="menu-header-text">Setting</span>
      </li>

      <li
        class="menu-item"
        :class="{ active: activeItem === '/admin-v1/Dashboard' }"
      >
        <RouterLink
          to="/admin-v1/Dashboard"
          @click="setActive('/admin-v1/Dashboard')"
          class="menu-link d-flex justify-content-between align-items-center"
        >
          <div class="d-flex align-items-center">
            <i class="menu-icon tf-icons bx bx-user"></i>
            <div>Profile</div>
          </div>
        </RouterLink>
      </li>

      <!-- <li
        class="menu-item"
        :class="{
          open: isOpen('MasterMenu'),
          active: activeItem === '/admin-v1/MasterData',
        }"
      >
        <a
          href="javascript:void(0);"
          @click.prevent="toggleSubmenu('MasterMenu')"
          class="menu-link menu-toggle"
        >
          <i class="menu-icon tf-icons bx bx-folder"></i>
          <div>Master Menu</div>
        </a>
        <ul class="menu-sub">
          <li
            class="menu-item"
            :class="{ active: activeItem === '/admin-v1/MasterData' }"
          >
            <RouterLink
              to="/admin-v1/MasterData"
              @click.stop="setActive('/admin-v1/MasterData')"
              class="menu-link"
            >
              <div>Master Data</div>
            </RouterLink>
            <RouterLink
              to="/admin-v1/MasterData"
              @click.stop="setActive('/admin-v1/MasterData')"
              class="menu-link"
            >
              <div>Master Data</div>
            </RouterLink>
            <RouterLink
              to="/admin-v1/MasterData"
              @click.stop="setActive('/admin-v1/MasterData')"
              class="menu-link"
            >
              <div>Master Data</div>
            </RouterLink>
          </li>
        </ul>
      </li> -->

      <!-- User Profile & Logout Bottom Fixed Card -->
      <li class="list-unstyled mt-auto pt-3 pb-2 px-2 sticky-bottom">
        <div class="bgi-sidebar-user-card">
          <div class="d-flex align-items-center gap-3">
            <div class="position-relative flex-shrink-0">
              <img
                src="/assets/img/avatars/1.png"
                alt="Profile Avatar"
                class="rounded-circle border border-2 border-warning shadow-sm"
                style="width: 46px; height: 46px; object-fit: cover"
              />
              <span
                class="position-absolute bottom-0 end-0 p-1 bg-success border border-dark rounded-circle"
                style="width: 12px; height: 12px"
                title="Status: Online"
              ></span>
            </div>
            <div class="d-flex flex-column overflow-hidden">
              <h6
                class="mb-0 fw-bold text-white text-truncate"
                style="font-size: 0.94rem"
              >
                {{ user.nama_lengkap }}
              </h6>
              <span
                class="text-warning fw-semibold text-truncate d-flex align-items-center"
                style="font-size: 0.75rem"
              >
                <i class="bx bxs-user me-1"></i>{{ user.nama_jabatan }}
              </span>
              <span
                class="text-warning fw-semibold text-truncate d-flex align-items-center"
                style="font-size: 0.75rem"
              >
                <i class="bx bxs-building me-1"></i>{{ user.nama_unitkerja }}
              </span>
            </div>
          </div>

          <button
            @click="handleLogout"
            class="btn bgi-logout-btn w-100 mt-3 d-flex align-items-center justify-content-center gap-2 shadow-sm"
            title="Keluar dari Sesi Aplikasi"
          >
            <i class="bx bx-log-out-circle fs-5"></i>
            <span>Keluar / Logout</span>
          </button>
        </div>
      </li>
    </ul>
  </aside>
</template>

<style scoped></style>
