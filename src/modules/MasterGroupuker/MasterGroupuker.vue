<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import DataTable from "../../components/DataTable/DataTable.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import Modal from "../../components/Modal/Modal.vue";
import { useSessionUser } from "../../composables/useSessionUser.js";
import {
  useMenuPermission,
  usePermissionKey,
} from "../../composables/usePermission.js";
import swal from "../../components/Swal/swal.js";
import { GroupUkerService } from "../../service/MasterGroupUker/MasterGroupUkerService.js";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import { GroupUkerDatatable } from "./components/GroupUkerDatatable.js";

const toast = useToast();
const loading = ref(false);
const dataGroupUker = ref([]);
const formGroupUker = ref();
const modalGroupUker = ref();
const permissions = useMenuPermission();
const permissionKey = usePermissionKey(permissions);
const columns = GroupUkerDatatable(permissions);
const user = useSessionUser();

const loadData = async () => {
  loading.value = true;
  try {
    const response = await GroupUkerService.loadDataGroupUker();
    await new Promise((resolve) => setTimeout(resolve, 1000));

    dataGroupUker.value = response.data;
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const handleSubmit = async () => {
  try {
    loading.value = true;
    const formData = new FormData(formGroupUker.value);
    const idGroupUker = formData.get("idGroupUker");

    const data = {
      namaGroupUker: formData.get("namaGroupUker"),
    };
    if (idGroupUker) {
      data.updateBy = user.value.nama_lengkap;
    } else {
      data.createdBy = user.value.nama_lengkap;
      data.createdAt = new Date().toISOString().slice(0, 19).replace("T", " ");
    }
    const response = await GroupUkerService.submitAddorEdit(idGroupUker, data);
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
    const response = await GroupUkerService.getEditData(id);

    openModal();
    formGroupUker.value.idGroupUker.value = response.data.id_groupuker;
    formGroupUker.value.namaGroupUker.value = response.data.nama_groupuker;
  } catch {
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
    await GroupUkerService.deleteGroupUker(id);

    toast.success("Data berhasil dihapus");
    refreshData();
  } catch (err) {
    toast.error("Data gagal dihapus");
  } finally {
    loading.value = false;
  }
};

const openModal = () => {
  modalGroupUker.value.show();
};

const closeModal = () => {
  modalGroupUker.value.hide();
  formGroupUker.value.reset();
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
    :id="'modalGroupUker'"
    ref="modalGroupUker"
    title="Tambah/Edit Group Unit Kerja"
    autocomplete="off"
    required
  >
    <form id="formGroupUker" ref="formGroupUker" @submit.prevent="handleSubmit">
      <input type="text" name="idGroupUker" id="idGroupUker" hidden />
      <div class="mb-3">
        <label>Nama Group Uker</label>
        <input
          type="text"
          class="form-control"
          name="namaGroupUker"
          id="namaGroupUker"
          placeholder="Masukkan Nama Group Uker"
          autocomplete="off"
          required
        />
      </div>
    </form>
    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="formGroupUker" class="btn btn-primary">
        Simpan
      </button>
    </template>
  </Modal>

  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Group Unit Kerja..."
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
          <h5 class="mb-0 fw-bold text-dark">List Group Unit Kerja</h5>
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataGroupUker.length }} Group Uker</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Group Unit Kerja"
        badgeText="Admin Portal"
        :showCreate="permissions.canInsert"
        createText="Tambah Group Uker Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        :data="dataGroupUker"
        :columns="columns"
        title="Export Data Group Uker"
        @edit="onEdit"
        @delete="onDelete"
      />
    </div>
  </div>
</template>
