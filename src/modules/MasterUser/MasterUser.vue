<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import swal from "../../components/Swal/swal.js";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import { MasterUserService } from "../../service/MasterUser/MasterUserService.js";
import { MasterUserDatatable } from "./components/MasterUserDatatables.js";
import { useSessionUser } from "../../composables/useSessionUser.js";
import Modal from "../../components/Modal/Modal.vue";

const loading = ref(false);
const toast = useToast();
const dataMasterUser = ref([]);
const columns = MasterUserDatatable();
const modalUser = ref();
const formMasterUser = ref();
const user = useSessionUser();

const loadMenu = async () => {
  loading.value = true;

  try {
    const response = await MasterUserService.loadDataMasterService();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dataMasterUser.value = response;
  } catch {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const refreshData = () => {
  loadMenu();
};

const openModal = () => {
  modalUser.value.show();
};

const closeModal = () => {
  modalUser.value.hide();
  formMasterUser.value.reset();
};

const onEdit = () => {
  console.log("Edit");
};

const onDelete = () => {
  console.log("Delete");
};

const onApprove = () => {
  console.log("Approve");
};

const onView = () => {
  console.log("View");
};

const customBtn = async (id, flag) => {
  const text = flag == 1 ? "Non Aktifkan" : "Aktifkan";
  const result = await swal.fire({
    title: text + " User Ini?",
    text: "Apakah anda yakin ingin " + text + " User Ini ?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya!",
    cancelButtonText: "Batal",
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    loading.value = true;
    const data = {
      flag: flag,
      updatedBy: user.value.nama_lengkap,
    };
    const response = await MasterUserService.isActiveUser(id, flag, data);

    if (response) {
      toast.success("User berhasil " + text);
      refreshData();
    }
  } catch (err) {
    toast.success(response.responseMessage);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadMenu();
});
</script>

<template>
  <Modal
    :id="'modalUser'"
    ref="modalUser"
    title="Tambah/Edit Master User"
    size="lg"
  >
    <form
      id="formMasterUser"
      ref="formMasterUser"
      @submit.prevent="handleSubmit"
    >
      <input type="text" name="idUser" id="idUser" hidden />
      <div class="mb-3">
        <label>Nama User</label>
        <input
          type="text"
          class="form-control"
          name="namaUser"
          id="namaUser"
          placeholder="Masukkan Nama User"
          autocomplete="off"
          required
        />
      </div>
    </form>

    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="formMasterUser" class="btn btn-primary">
        Simpan
      </button>
    </template>
  </Modal>

  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Master User..."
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
          <h5 class="mb-0 fw-bold text-dark">List Master User</h5>
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataMasterUser.length }} User</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Master User"
        badgeText="Admin Portal"
        :showCreate="true"
        createText="Tambah User Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        title="Export Data Master User"
        :data="dataMasterUser"
        :columns="columns"
        @edit="onEdit"
        @delete="onDelete"
        @view="onView"
        @approve="onApprove"
        @custom="customBtn"
      />
    </div>
  </div>
</template>
