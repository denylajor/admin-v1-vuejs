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

import { MasterBagianService } from "../../service/MasterBagian/MasterBagianService.js";
import { MasterBagianDatatable } from "./components/MastrBagianDatatable.js";

const toast = useToast();
const loading = ref(false);
const dataMasterBagian = ref([]);
const dataMasterDivisi = ref([]);
const selectedDivisi = ref(null);
const formMasterBagian = ref();
const modalBagian = ref();
const user = useSessionUser();
const permissions = useMenuPermission();
const permissionKey = usePermissionKey(permissions);
const columns = MasterBagianDatatable(permissions);

const loadBagian = async () => {
  loading.value = true;
  try {
    const response = await MasterBagianService.getAllBagian();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dataMasterBagian.value = response.dataBagian;
    dataMasterDivisi.value = response.dataDivisi;
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const handleSubmit = async () => {
  try {
    loading.value = true;
    const formData = new FormData(formMasterBagian.value);
    const idBagian = formData.get("idBagian");
    const data = {
      idDivisi: selectedDivisi.value?.id_divisi ?? 0,
      namaBagian: formData.get("namaBagian"),
    };

    if (idBagian) {
      data.updatedBy = user.value.nama_lengkap;
    } else {
      data.createdBy = user.value.nama_lengkap;
      data.createdAt = new Date().toISOString().slice(0, 19).replace("T", " ");
    }

    const response = await MasterBagianService.submitAddorEdit(idBagian, data);
    toast.success(response.responseMessage);
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    closeModal();
    loading.value = false;
    refreshData();
  }
};

const openModal = () => {
  modalBagian.value.show();
};

const closeModal = () => {
  formMasterBagian.value.reset();
  selectedDivisi.value = null;
  modalBagian.value.hide();
};

const onEdit = async (id) => {
  if (!permissions.value.canUpdate) return;
  try {
    const response = await MasterBagianService.getEditData(id);
    formMasterBagian.value.idBagian.value = response.data.id_bagian;
    formMasterBagian.value.namaBagian.value = response.data.nama_bagian;
    selectedDivisi.value = {
      id_divisi: response.data.id_divisi,
      nama_divisi: response.data.nama_divisi,
    };
    openModal();
  } catch (err) {
    toast.error("Data gagal diambil");
  }
};

const onDelete = async (id) => {
  if (!permissions.value.canDelete) return;
  const result = await swal.fire({
    title: "Hapus Data Ini?",
    text: "Apakah anda yakin ingin menghapus data ini?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    loading.value = true;
    const response = await MasterBagianService.deleteData(id);

    if (response) {
      toast.success("Data berhasil dihapus");
      refreshData();
    }
  } catch (err) {
    toast.error("Data gagal dihapus");
  } finally {
    loading.value = false;
  }
};

const refreshData = () => {
  loadBagian();
};

onMounted(async () => {
  await loadBagian();
});
</script>

<template>
  <Modal
    :id="'modalBagian'"
    ref="modalBagian"
    title="Tambah/Edit Master Bagian"
    size="lg"
  >
    <form
      id="formMasterBagian"
      ref="formMasterBagian"
      @submit.prevent="handleSubmit"
    >
      <input type="text" name="idBagian" id="idBagian" hidden />
      <div class="mb-3">
        <label>Pilih Divisi</label>
        <Multiselect
          v-model="selectedDivisi"
          :options="dataMasterDivisi"
          label="nama_divisi"
          track-by="id_divisi"
          placeholder="Pilih Divisi"
          required
        />
      </div>

      <div class="mb-3">
        <label>Nama Bagian</label>
        <input
          type="text"
          class="form-control"
          name="namaBagian"
          id="namaBagian"
          placeholder="Masukkan Nama Bagian"
          autocomplete="off"
          required
        />
      </div>
    </form>

    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="formMasterBagian" class="btn btn-primary">
        Simpan
      </button>
    </template>
  </Modal>

  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Master Bagian..."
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
          <h5 class="mb-0 fw-bold text-dark">List Master Bagian</h5>
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataMasterBagian.length }} Bagian</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Bagian"
        badgeText="Admin Portal"
        :showCreate="permissions.canInsert"
        createText="Tambah Bagian Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        :data="dataMasterBagian"
        :columns="columns"
        title="Export Data Master Bagian"
        @edit="onEdit"
        @delete="onDelete"
      />
    </div>
  </div>
</template>
