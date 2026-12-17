<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import DataTable from "../../components/DataTable/DataTable.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import Modal from "../../components/Modal/Modal.vue";
import swal from "../../components/Swal/swal.js";
import { useSessionUser } from "../../composables/useSessionUser.js";
import {
  useMenuPermission,
  usePermissionKey,
} from "../../composables/usePermission.js";
import { MasterAtmService } from "../../service/MasterAtm/MasterAtmService.js";
import { MasterAtmDatatable } from "./components/MasterAtmDatatable.js";

const toast = useToast();
const loading = ref(false);
const dataList = ref([]);
const formRef = ref();
const modalRef = ref();
const user = useSessionUser();
const permissions = useMenuPermission();
const permissionKey = usePermissionKey(permissions);
const columns = MasterAtmDatatable(permissions);

const loadData = async () => {
  loading.value = true;
  try {
    dataList.value = await MasterAtmService.loadData();
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const onEdit = async (id) => {
  if (!permissions.value.canUpdate) return;
  try {
    const response = await MasterAtmService.getEditData(id);
    openModal();
    formRef.value.id.value = response.id;
    formRef.value.nama.value = response.nama;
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

  if (!result.isConfirmed) return;

  try {
    loading.value = true;
    const response = await MasterAtmService.deleteData(id);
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

const onView = (id) => {
  if (!permissions.value.canView) return;
  toast.info(`Menampilkan detail ID: ${id}`);
};

const onApprove = (id) => {
  if (!permissions.value.canApprove) return;
  toast.success(`Berhasil menyetujui ID: ${id}`);
};

const handleSubmit = async () => {
  const formData = new FormData(formRef.value);
  const id = formData.get("id");

  if (id && !permissions.value.canUpdate) return;
  if (!id && !permissions.value.canInsert) return;

  try {
    loading.value = true;
    const data = {
      nama: formData.get("nama"),
    };

    if (id) {
      data.updatedBy = user.value?.nama_lengkap;
    } else {
      data.createdBy = user.value?.nama_lengkap;
    }

    const response = await MasterAtmService.submitAddorEdit(id, data);
    toast.success(response?.responseMessage || "Data berhasil disimpan");
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    closeModal();
    loading.value = false;
    refreshData();
  }
};

const openModal = () => {
  if (!permissions.value.canInsert && !permissions.value.canUpdate) return;
  modalRef.value.show();
};

const closeModal = () => {
  formRef.value.reset();
  modalRef.value.hide();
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
    :id="'modalMasterAtm'"
    ref="modalRef"
    title="Tambah/Edit Master Atm"
    size="lg"
  >
    <form id="formMasterAtm" ref="formRef" @submit.prevent="handleSubmit">
      <input type="text" name="id" id="id" hidden />
      <div class="mb-3">
        <label>Nama</label>
        <input
          type="text"
          class="form-control"
          name="nama"
          id="nama"
          placeholder="Masukkan Nama"
          autocomplete="off"
          required
        />
      </div>
    </form>

    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="formMasterAtm" class="btn btn-primary">
        Simpan
      </button>
    </template>
  </Modal>

  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Master Atm..."
    subtext="Mohon tunggu sebentar, data sedang dipersiapkan dari server"
    icon="bx bx-list-ul"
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
          <i class="bx bx-list-ul fs-4 text-primary"></i>
        </span>
        <div>
          <h5 class="mb-0 fw-bold text-dark">List Master Atm</h5>
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataList.length }} Data</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Master Atm"
        badgeText="Admin Portal"
        :showCreate="permissions.canInsert"
        createText="Tambah Master Atm"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        :data="dataList"
        :columns="columns"
        title="Export Data Master Atm"
        @edit="onEdit"
        @delete="onDelete"
        @view="onView"
        @approve="onApprove"
      />
    </div>
  </div>
</template>
