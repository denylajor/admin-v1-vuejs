<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import Multiselect from "vue-multiselect";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import Modal from "../../components/Modal/Modal.vue";
import { useSessionUser } from "../../composables/useSessionUser.js";
import swal from "../../components/Swal/swal.js";

import { MasterJabatanDatatable } from "./components/MasterJabatanDatatable.js";

const toast = useToast();
const loading = ref(false);
const user = useSessionUser();
const modalJabatan = ref();
const formMasterJabatan = ref();
const dataMasterJabatan = ref([]);
const columns = MasterJabatanDatatable();

const loadData = async () => {
  loading.value = true;

  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const onEdit = async (id) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // openModal();
  } catch (err) {
    toast.error("Data gagal diambil");
  }
};

const onDelete = async (id) => {
  const result = await swal.fire({
    title: "Hapus Data Ini?",
    text: "Apakah anda yakin ingin menghapus data ini?",
    icon: "warning",
    showCancelButton: true,
  });
};

const openModal = () => {
  modalJabatan.value.show();
};

const closeModal = () => {
  formMasterMenu.value.reset();
  modalJabatan.value.hide();
  formMasterJabatan.value = null;
};

const refreshData = () => {
  loadData();
};

onMounted(() => {
  loadData();
});
</script>

<template>
  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Master Menu..."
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
          <h5 class="mb-0 fw-bold text-dark">List Master Jabatan</h5>
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: 0 Jabatan</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Master Jabatan"
        badgeText="Admin Portal"
        :showCreate="true"
        createText="Tambah Jabatan Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :data="dataMasterJabatan"
        :columns="columns"
        title="Export Data Master Jabatan"
        @edit="onEdit"
        @delete="onDelete"
      />
    </div>
  </div>
</template>
