<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import { getPermissionMenu } from "../../api/PermissionMenu/PermissionMenuApi.js";
import swal from "../../components/Swal/swal";
import {
  clearSessionUser,
  useSessionUser,
} from "../../composables/useSessionUser.js";
import { setMenuPermissions } from "../../composables/usePermission.js";

const route = useRoute();
const router = useRouter();
const toast = useToast();
const user = useSessionUser();
const activeItem = ref(route.path);
const openMenus = ref([]);

const parentMenu = ref([]);
const menuInnerRef = ref(null);
const isUserCardHidden = ref(false);
const isUserCardExpanded = ref(false);
const isMenuOverflowing = ref(false);

const updateSidebarCardVisibility = () => {
  const height = window.innerHeight;
  const el = menuInnerRef.value;
  const overflowing = el ? el.scrollHeight > el.clientHeight + 4 : false;
  isMenuOverflowing.value = overflowing;

  // Sembunyikan card user saat viewport pendek (misalnya browser di-zoom in)
  // atau saat zoom > 100% dan daftar menu melebihi tinggi sidebar
  const shouldHide =
    height < 680 || (window.devicePixelRatio > 1.1 && overflowing);
  isUserCardHidden.value = shouldHide;

  if (!shouldHide) {
    isUserCardExpanded.value = false;
  }
};

const loadMenu = async () => {
  const response = await getPermissionMenu(user.value.id_jabatan);
  setMenuPermissions(response.data || []);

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
  nextTick(updateSidebarCardVisibility);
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
  loadMenu().then(() => {
    nextTick(updateSidebarCardVisibility);
  });
  updateSidebarCardVisibility();
  window.addEventListener("resize", updateSidebarCardVisibility);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateSidebarCardVisibility);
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

    <ul ref="menuInnerRef" class="menu-inner py-2">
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
        :class="{ active: activeItem === '/admin-v1/Profile' }"
      >
        <RouterLink
          to="/admin-v1/Profile"
          @click="setActive('/admin-v1/Profile')"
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
      <li
        v-if="!isUserCardHidden || isUserCardExpanded"
        class="list-unstyled mt-auto pt-3 pb-2 px-2 bgi-sidebar-user-card-wrapper"
        :class="{ 'sticky-bottom': !isMenuOverflowing && !isUserCardHidden }"
      >
        <div class="bgi-sidebar-user-card position-relative">
          <button
            v-if="isUserCardHidden"
            type="button"
            @click="isUserCardExpanded = false"
            class="btn btn-sm position-absolute top-0 end-0 m-1 text-white-50 p-1 lh-1"
            title="Perkecil Card User"
          >
            <i class="bx bx-chevron-down fs-5"></i>
          </button>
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

      <!-- Compact Mini Bar saat Zoom / Card Disembunyikan -->
      <li v-else class="list-unstyled mt-auto pt-2 pb-2 px-2">
        <div class="bgi-sidebar-mini-bar d-flex align-items-center gap-2">
          <button
            type="button"
            @click="isUserCardExpanded = true"
            class="btn bgi-mini-user-btn d-flex align-items-center gap-2 flex-grow-1 overflow-hidden text-start"
            :title="`${user.nama_lengkap} (${user.nama_jabatan})`"
          >
            <img
              src="/assets/img/avatars/1.png"
              alt="Profile Avatar"
              class="rounded-circle border border-warning flex-shrink-0"
              style="width: 24px; height: 24px; object-fit: cover"
            />
            <span
              class="text-white text-truncate fw-semibold"
              style="font-size: 0.76rem"
            >
              {{ user.nama_lengkap }}
            </span>
            <i class="bx bx-chevron-up text-warning ms-auto flex-shrink-0"></i>
          </button>

          <button
            type="button"
            @click="handleLogout"
            class="btn bgi-logout-btn btn-sm d-flex align-items-center justify-content-center px-2 py-1 flex-shrink-0"
            title="Keluar / Logout"
          >
            <i class="bx bx-log-out-circle fs-6"></i>
          </button>
        </div>
      </li>
    </ul>
  </aside>
</template>

<style scoped>
.bgi-sidebar-mini-bar {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;
  padding: 0.3rem 0.4rem;
}

.bgi-mini-user-btn {
  background: transparent;
  border: none;
  padding: 0.15rem 0.25rem;
}

.bgi-mini-user-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 6px;
}
</style>
