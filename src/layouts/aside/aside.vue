<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import { useToast } from "vue-toastification";
import swal from "../../components/Swal/swal";

const router = useRoute();
const toast = useToast();

const activeItem = ref(router.path);
const openMenus = ref([]);

const setActive = (item) => {
  activeItem.value = item;
  if (item.startsWith("Master") && !openMenus.value.includes("MasterMenu")) {
    openMenus.value.push("MasterMenu");
  }
  if (typeof window !== "undefined" && window.innerWidth < 1200) {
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
  console.log(menuKey);
  return openMenus.value.includes(menuKey);
};

const toggleSidebarCollapse = () => {
  const html = document.documentElement;
  if (html.classList.contains("layout-menu-collapsed")) {
    html.classList.remove("layout-menu-collapsed");
  } else {
    html.classList.add("layout-menu-collapsed");
  }
};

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
    sessionStorage.removeItem("token");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Logout Berhasil! Sampai jumpa . . .");
    router.push("/CRO/Auth");
  }
};
</script>

<template>
  <aside id="layout-menu" class="layout-menu menu-vertical menu bg-menu-theme">
    <!-- Brand Logo & Header -->
    <div
      class="app-brand demo d-flex align-items-center justify-content-between"
    >
      <a
        href="/CRO/Dashboard"
        class="app-brand-link d-flex align-items-center text-decoration-none"
      >
        <div class="bgi-logo-wrapper me-2">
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

    <div class="menu-inner-shadow"></div>

    <ul class="menu-inner py-2">
      <li
        class="menu-item"
        :class="{ active: activeItem === '/CRO/Dashboard' }"
      >
        <RouterLink
          to="/CRO/Dashboard"
          @click="setActive('/CRO/Dashboard')"
          class="menu-link d-flex justify-content-between align-items-center"
        >
          <div class="d-flex align-items-center">
            <i class="menu-icon tf-icons bx bx-home"></i>
            <div>Dashboard CRO</div>
          </div>
          <span
            class="badge bg-danger rounded-pill px-2 py-1"
            style="font-size: 0.68rem"
            >Live</span
          >
        </RouterLink>
      </li>

      <!-- Section: Master Data -->
      <li class="menu-header small text-uppercase">
        <span class="menu-header-text">Menu</span>
      </li>

      <li
        class="menu-item"
        :class="{
          open: isOpen('MasterMenu'),
          active: activeItem === '/CRO/MasterData',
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
            :class="{ active: activeItem === '/CRO/MasterData' }"
          >
            <RouterLink
              to="/CRO/MasterData"
              @click.stop="setActive('/CRO/MasterData')"
              class="menu-link"
            >
              <div>Master Data</div>
            </RouterLink>
          </li>
        </ul>
      </li>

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
                Deni Lazor
              </h6>
              <span
                class="text-warning fw-semibold text-truncate d-flex align-items-center"
                style="font-size: 0.75rem"
              >
                <i class="bx bx-shield-quarter me-1"></i>Lead CRO Executive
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

<style scoped>
.sticky-bottom {
  position: sticky;
  bottom: 0;
  z-index: 10;
  margin-top: auto !important;
  background: linear-gradient(0deg, #161a23 75%, rgba(22, 26, 35, 0) 100%);
  padding-top: 1rem !important;
}

.bgi-sidebar-user-card {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.12) 0%,
    rgba(255, 255, 255, 0.04) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 14px;
  padding: 1rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(10px);
  transition: all 0.25s ease;
}

.bgi-sidebar-user-card:hover {
  border-color: rgba(255, 158, 27, 0.45);
  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.45),
    0 0 15px rgba(255, 158, 27, 0.15);
}

.bgi-logout-btn {
  background: linear-gradient(135deg, #ea5455 0%, #bd2130 100%);
  border: none;
  color: #ffffff;
  font-weight: 600;
  font-size: 0.84rem;
  padding: 0.55rem 1rem;
  border-radius: 10px;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(234, 84, 85, 0.35);
}

.bgi-logout-btn:hover {
  background: linear-gradient(135deg, #dc3545 0%, #a71d2a 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(234, 84, 85, 0.55);
  color: #ffffff;
}
</style>
