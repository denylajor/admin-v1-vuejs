<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import Multiselect from "vue-multiselect";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import Modal from "../../components/Modal/Modal.vue";
import { useSessionUser } from "../../composables/useSessionUser.js";
import {
  useMenuPermission,
  usePermissionKey,
} from "../../composables/usePermission.js";
import swal from "../../components/Swal/swal.js";
import { MasterDivisiDatatable } from "./components/MasterDivisiDatatable.js";
import { MasterDivisiService } from "../../service/MasterDivisi/MasterDivisiService.js";

const toast = useToast();
const loading = ref(false);
const dataDivisi = ref([]);
const user = useSessionUser();
const permissions = useMenuPermission();
const permissionKey = usePermissionKey(permissions);
const columns = MasterDivisiDatatable(permissions);
const formDivisi = ref();
const modalDivisi = ref();

const loadData = async () => {
  loading.value = true;

  try {
    const response = await MasterDivisiService.getAllDivisi();
    await new Promise((resolve) => setTimeout(resolve, 1000));

    dataDivisi.value = response.data;
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const handleSubmit = async () => {
  try {
    loading.value = true;

    const formData = new FormData(formDivisi.value);
    const idDivsi = formData.get("idDivisi");

    const data = {
      namaDivisi: formData.get("namaDivisi"),
      kodeDivisi: formData.get("kodeDivisi"),
    };

    if (idDivsi) {
      data.updatedBy = user.value.nama_lengkap;
    } else {
      data.createdBy = user.value.nama_lengkap;
      data.createdAt = new Date().toISOString().slice(0, 19).replace("T", " ");
    }

    const response = await MasterDivisiService.submitAddorEdit(idDivsi, data);
    toast.success(response.responseMessage);
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    loading.value = false;
    closeModal();
    refreshData();
  }
};

const onEdit = async (id) => {
  if (!permissions.value.canUpdate) return;
  try {
    const response = await MasterDivisiService.getEditData(id);
    openModal();
    formDivisi.value.idDivisi.value = response.data.id_divisi;
    formDivisi.value.namaDivisi.value = response.data.nama_divisi;
    formDivisi.value.kodeDivisi.value = response.data.kode_divisi;
  } catch (err) {
    toast.error("Data gagal diambil");
  }
};

const onDelete = async (id) => {
  if (!permissions.value.canDelete) return;
  const result = await swal.fire({
    title: "Hapus Data Ini?",
    text: "Apakah anda yakin ingin menghapus data ini ?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    const responseDelete = await MasterDivisiService.deleteDivisi(id);
    toast.success(responseDelete.responseMessage);
    refreshData();
  } catch (err) {
    toast.error("Data Divisi Dagal Di Hapus");
  } finally {
    loading.value = false;
  }
};

const openModal = async () => {
  modalDivisi.value.show();
};

const closeModal = async () => {
  formDivisi.value.reset();
  modalDivisi.value.hide();
};

const refreshData = async () => {
  loadData();
};

onMounted(() => {
  loadData();
});
</script>

<template>
  <Modal
    :id="'modalDivisi'"
    ref="modalDivisi"
    title="Tambah/Edit Master Divisi"
    size="lg"
  >
    <form id="formDivisi" ref="formDivisi" @submit.prevent="handleSubmit">
      <input type="text" name="idDivisi" id="idDivisi" hidden />

      <div class="mb-3">
        <label>Nama Divisi</label>
        <input
          type="text"
          class="form-control"
          name="namaDivisi"
          id="namaDivisi"
          placeholder="Masukkan Nama Divisi"
          autocomplete="off"
          required
        />
      </div>

      <div class="mb-3">
        <label>Kode Divisi</label>
        <input
          type="text"
          class="form-control"
          name="kodeDivisi"
          id="kodeDivisi"
          placeholder="Masukkan Kode Divisi"
          autocomplete="off"
          required
        />
      </div>
    </form>

    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="formDivisi" class="btn btn-primary">
        Simpan
      </button>
    </template>
  </Modal>

  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Master Divisi..."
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
          <h5 class="mb-0 fw-bold text-dark">List Master Divisi</h5>
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataDivisi.length }} Divisi</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Divisi Tersistem"
        badgeText="Admin Portal"
        :showCreate="permissions.canInsert"
        createText="Tambah Divisi Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        :data="dataDivisi"
        :columns="columns"
        title="Export Data Master Divisi"
        @edit="onEdit"
        @delete="onDelete"
      />
    </div>
  </div>
</template>
