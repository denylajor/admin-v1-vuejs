<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import { getAllMasterMenu } from "../../api/MasterMenu/MasterMenuApi";
import { MasterMenuDatatable } from "./components/MasterMenuDatatable.js";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";

const toast = useToast();
const loading = ref(false);
const dataMasterMenu = ref([]);

const columns = MasterMenuDatatable();

const loadMenu = async () => {
  loading.value = true;

  await new Promise((resolve) => setTimeout(resolve, 1000));
  try {
    const response = await getAllMasterMenu();
    console.log(response.data);
    dataMasterMenu.value = response.data;
  } catch (err) {
    err.preventDefault();
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const openModal = () => {
  console.log("Tambah Data");
};

const refreshData = () => {
  loadMenu();
};

onMounted(loadMenu);
</script>

<template>
  <ModernLoading
    v-if="loading"
    variant="spinner"
    text="Memuat Master Menu..."
    subtext="Mohon tunggu sebentar, data menu sedang dipersiapkan dari server"
    icon="bx bx-menu-alt-left"
  />

  <div
    v-else
    class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4"
    style="background: #ffffff"
  >
    <div
      class="card-header bg-white border-bottom p-4 d-flex justify-content-between align-items-center"
    >
      <div class="d-flex align-items-center gap-2">
        <span
          class="badge bg-label-primary p-2 rounded-circle d-flex align-items-center justify-content-center"
          style="width: 38px; height: 38px"
        >
          <i class="bx bx-menu-alt-left fs-4 text-primary"></i>
        </span>
        <div>
          <h5 class="mb-0 fw-bold text-dark">List Master Menu</h5>
          <small class="text-muted"
            >Kelola struktur navigasi dan hak akses menu portal</small
          >
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataMasterMenu.length }} Menu</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Menu Tersistem"
        badgeText="CRO Portal"
        :showCreate="true"
        createText="Tambah Menu Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :data="dataMasterMenu"
        :columns="columns"
        title="Export Data Master Menu"
      />
    </div>
  </div>
</template>
