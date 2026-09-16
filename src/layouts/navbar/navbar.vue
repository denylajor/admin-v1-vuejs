<script setup>
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import {
  useSessionUser,
  clearSessionUser,
} from "../../composables/useSessionUser";
import swal from "../../components/Swal/swal";

const unreadAlerts = ref(3);
const user = useSessionUser();
const router = useRouter();
const toast = useToast();

const greeting = computed(() => {
  const hour = new Date().getHours();

  if (hour >= 4 && hour < 11) {
    return "Selamat Pagi";
  } else if (hour >= 11 && hour < 15) {
    return "Selamat Siang";
  } else if (hour >= 15 && hour < 18) {
    return "Selamat Sore";
  } else {
    return "Selamat Malam";
  }
});

const toggleSidebar = () => {
  const wrapper = document.querySelector(".layout-wrapper");
  const html = document.documentElement;
  const body = document.body;
  if (wrapper) wrapper.classList.toggle("layout-menu-expanded");
  if (html) html.classList.toggle("layout-menu-expanded");
  if (body) body.classList.toggle("layout-menu-expanded");
};

const logout = async () => {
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
</script>

<template>
  <nav
    class="layout-navbar container-fluid navbar navbar-expand-xl navbar-detached align-items-center bg-navbar-theme"
    id="layout-navbar"
  >
    <div
      class="layout-menu-toggle navbar-nav align-items-xl-center me-3 me-xl-0 d-xl-none"
    >
      <a
        class="nav-item nav-link px-0 me-xl-4 text-white"
        href="javascript:void(0)"
        @click.prevent="toggleSidebar"
      >
        <i class="bx bx-menu bx-sm"></i>
      </a>
    </div>

    <div
      class="navbar-nav-right d-flex align-items-center w-100 justify-content-between"
      id="navbar-collapse"
    >
      <!-- Modern Welcome Greeting -->
      <div class="navbar-nav align-items-center">
        <div class="nav-item d-flex align-items-center">
          <div class="bgi-welcome-box d-flex align-items-center">
            <div class="bgi-welcome-icon me-3">
              <i class="bx bx-sun fs-4 text-warning"></i>
            </div>
            <div class="d-flex flex-column">
              <span class="text-white fw-bold fs-6 mb-0">
                {{ greeting }},
                <span class="text-warning">{{ user.nama_lengkap }}</span> 👋
              </span>
              <!-- <small class="text-white-50" style="font-size: 0.75rem">
                Portal Risk Management & Early Warning System (CRO)
              </small> -->
            </div>
          </div>
        </div>
      </div>
      <!-- /Welcome Greeting -->

      <!-- Right Side Actions & User Profile -->
      <ul class="navbar-nav flex-row align-items-center gap-2 gap-md-3">
        <!-- BRI System Status Pill -->
        <li class="nav-item d-none d-lg-block">
          <div class="bgi-navbar-pill" title="Status Jaringan Core BGI">
            <div class="bgi-pill-indicator"></div>
            <span>Good Connection</span>
          </div>
        </li>

        <!-- Notification Icon -->
        <li class="nav-item dropdown-notifications navbar-dropdown dropdown">
          <a
            class="nav-link bgi-nav-icon-btn hide-arrow"
            href="javascript:void(0);"
            data-bs-toggle="dropdown"
            title="Pemberitahuan Risiko & EWS"
          >
            <i class="bx bx-bell fs-5"></i>
            <span v-if="unreadAlerts > 0" class="bgi-nav-badge">{{
              unreadAlerts
            }}</span>
          </a>
          <ul
            class="dropdown-menu dropdown-menu-end py-0 shadow-lg border-0"
            style="min-width: 320px; border-radius: 12px; overflow: hidden"
          >
            <li
              class="dropdown-menu-header bg-primary p-3 text-white d-flex justify-content-between align-items-center"
              style="background: #003a70 !important"
            >
              <span class="fw-bold"
                ><i class="bx bx-shield-quarter me-1"></i> EWS Risk Alerts</span
              >
              <span
                class="badge bg-warning text-dark fw-bold rounded-pill px-2 py-1"
                >{{ unreadAlerts }} Baru</span
              >
            </li>
            <li class="list-group list-group-flush p-2">
              <a
                href="javascript:void(0)"
                class="list-group-item list-group-item-action d-flex align-items-start border-0 rounded mb-1 py-2"
              >
                <div class="avatar me-3 flex-shrink-0">
                  <span class="avatar-initial rounded-circle bg-label-danger"
                    ><i class="bx bx-error-circle"></i
                  ></span>
                </div>
                <div class="flex-grow-1">
                  <h6 class="mb-1 fw-bold text-dark fs-6">
                    PT. Maju Bersama Corp
                  </h6>
                  <p class="mb-0 text-muted small">
                    Indikasi penurunan omset > 25% (Sektor Ritel)
                  </p>
                  <small class="text-danger fw-semibold"
                    >10 menit yang lalu</small
                  >
                </div>
              </a>
              <a
                href="javascript:void(0)"
                class="list-group-item list-group-item-action d-flex align-items-start border-0 rounded py-2"
              >
                <div class="avatar me-3 flex-shrink-0">
                  <span class="avatar-initial rounded-circle bg-label-warning"
                    ><i class="bx bx-trending-down"></i
                  ></span>
                </div>
                <div class="flex-grow-1">
                  <h6 class="mb-1 fw-bold text-dark fs-6">CV. Karya Abadi</h6>
                  <p class="mb-0 text-muted small">
                    Jatuh tempo fasilitas kredit dalam 14 hari
                  </p>
                  <small class="text-warning fw-semibold"
                    >2 jam yang lalu</small
                  >
                </div>
              </a>
            </li>
            <li
              class="dropdown-menu-footer border-top p-2 text-center bg-light"
            >
              <a href="javascript:void(0)" class="text-primary fw-bold small"
                >Lihat Semua EWS & Laporan <i class="bx bx-right-arrow-alt"></i
              ></a>
            </li>
          </ul>
        </li>

        <!-- User Profile Dropdown -->
        <li class="nav-item navbar-dropdown dropdown-user dropdown ms-1">
          <a
            class="nav-link dropdown-toggle hide-arrow p-0"
            href="javascript:void(0);"
            data-bs-toggle="dropdown"
          >
            <div class="bgi-user-dropdown-btn">
              <img
                src="/assets/img/avatars/1.png"
                alt="CRO Avatar"
                class="bgi-user-avatar"
              />
              <div class="d-none d-sm-flex flex-column text-start me-1">
                <span class="bgi-user-name">{{ user.nama_lengkap }}</span>
                <span class="bgi-user-role">{{ user.nama_jabatan }}</span>
              </div>
              <i
                class="bx bx-chevron-down text-white-50 fs-6 d-none d-sm-inline"
              ></i>
            </div>
          </a>
          <ul
            class="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2"
            style="border-radius: 12px; min-width: 230px"
          >
            <li>
              <a class="dropdown-item px-3 py-2" href="#">
                <div class="d-flex align-items-center">
                  <div class="flex-shrink-0 me-3">
                    <img
                      src="/assets/img/avatars/1.png"
                      alt
                      class="w-px-40 h-auto rounded-circle border border-2 border-primary"
                    />
                  </div>
                  <div class="flex-grow-1">
                    <span class="fw-bold d-block text-dark">{{
                      user.nama_lengkap
                    }}</span>
                    <small class="text-muted">{{ user.nama_jabatan }}</small>
                  </div>
                </div>
              </a>
            </li>
            <li>
              <div class="dropdown-divider my-1"></div>
            </li>
            <li>
              <button class="dropdown-item px-3 py-2 d-flex align-items-center">
                <i class="bx bx-user me-2 text-primary fs-5"></i>
                <span>Profile</span>
              </button>
            </li>

            <li>
              <div class="dropdown-divider my-1"></div>
            </li>
            <li>
              <button
                class="dropdown-item px-3 py-2 d-flex align-items-center text-danger fw-semibold"
                @click="logout"
              >
                <i class="bx bx-power-off me-2 fs-5"></i>
                <span>Keluar (Log Out)</span>
              </button>
            </li>
          </ul>
        </li>
        <!--/ User Profile Dropdown -->
      </ul>
    </div>
  </nav>
</template>
