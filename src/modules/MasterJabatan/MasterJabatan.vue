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

import { MasterJabatanDatatable } from "./components/MasterJabatanDatatable.js";
import { MasterJabatanService } from "../../service/MasterJabatan/MasterJabatanService.js";

const toast = useToast();
const loading = ref(false);
const user = useSessionUser();
const modalJabatan = ref();
const formMasterJabatan = ref();
const dataMasterJabatan = ref([]);
const dataBagian = ref([]);
const selectBagian = ref(null);
const permissions = useMenuPermission();
const permissionKey = usePermissionKey(permissions);
const columns = MasterJabatanDatatable(permissions);

const loadData = async () => {
  loading.value = true;

  try {
    const response = await MasterJabatanService.loadDataMasterJabatan();
    dataMasterJabatan.value = response.dataJabatan;
    dataBagian.value = response.dataBagian;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const customLabelBagian = (option) => {
  return `${option.nama_divisi} | ${option.nama_bagian}`;
};

const handleSubmit = async () => {
  try {
    const formData = new FormData(formMasterJabatan.value);
    const idJabatan = formData.get("idJabatan");
    const data = {
      idBagian: selectBagian.value?.id_bagian ?? 0,
      namaJabatan: formData.get("namaJabatan"),
    };

    if (idJabatan) {
      data.updatedBy = user.value.nama_lengkap;
    } else {
      data.createdBy = user.value.nama_lengkap;
      data.createdAt = new Date().toISOString().slice(0, 19).replace("T", " ");
    }

    const response = await MasterJabatanService.submitAddorEdit(
      idJabatan,
      data,
    );
    toast.success(response.responseMessage);
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    closeModal();
    loading.value = false;
    refreshData();
  }
};

const onEdit = async (id) => {
  if (!permissions.value.canUpdate) return;
  try {
    const response = await MasterJabatanService.getEditData(id);
    openModal();
    formMasterJabatan.value.idJabatan.value = response.data.id_jabatan;
    selectBagian.value = {
      id_bagian: response.data.id_bagian,
      nama_divisi: response.data.nama_divisi,
      nama_bagian: response.data.nama_bagian,
    };
    formMasterJabatan.value.namaJabatan.value = response.data.nama_jabatan;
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
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    loading.value = true;
    const response = await MasterJabatanService.deleteData(id);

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

const openModal = () => {
  modalJabatan.value.show();
};

const closeModal = () => {
  formMasterJabatan.value.reset();
  selectBagian.value = null;
  modalJabatan.value.hide();
};

const refreshData = () => {
  loadData();
};

onMounted(() => {
  loadData();
});
</script>

<template>
  <Modal
    :id="'modalJabatan'"
    ref="modalJabatan"
    title="Tambah/Edit Master Jabatan"
    size="lg"
  >
    <form
      id="formMasterJabatan"
      ref="formMasterJabatan"
      @submit.prevent="handleSubmit"
    >
      <input type="text" name="idJabatan" id="idJabatan" hidden />

      <div class="mb-3">
        <label>Bagian</label>
        <Multiselect
          v-model="selectBagian"
          :options="dataBagian"
          :custom-label="customLabelBagian"
          track-by="id_bagian"
          placeholder="Pilih Bagian"
          required
        />
      </div>

      <div class="mb-3">
        <label>Nama Jabatan</label>
        <input
          type="text"
          class="form-control"
          name="namaJabatan"
          id="namaJabatan"
          placeholder="Masukkan Nama Jabatan"
          autocomplete="off"
          required
        />
      </div>
    </form>

    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="formMasterJabatan" class="btn btn-primary">
        Simpan
      </button>
    </template>
  </Modal>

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
        >Total: {{ dataMasterJabatan.length }} Jabatan</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Master Jabatan"
        badgeText="Admin Portal"
        :showCreate="permissions.canInsert"
        createText="Tambah Jabatan Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        :data="dataMasterJabatan"
        :columns="columns"
        title="Export Data Master Jabatan"
        @edit="onEdit"
        @delete="onDelete"
      />
    </div>
  </div>
</template>
