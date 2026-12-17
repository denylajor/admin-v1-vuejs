<script setup>
import { ref, computed, onMounted } from "vue";
import { useToast } from "vue-toastification";
import Multiselect from "vue-multiselect";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import { MasterMenuService } from "../../service/MasterMenu/MasterMenuService.js";
import { MasterMenuDatatable } from "./components/MasterMenuDatatable.js";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import Modal from "../../components/Modal/Modal.vue";
import { useSessionUser } from "../../composables/useSessionUser.js";
import { useMenuPermission } from "../../composables/usePermission.js";
import swal from "../../components/Swal/swal.js";

const toast = useToast();
const loading = ref(false);
const dataMasterMenu = ref([]);
const parentMenu = ref([]);
const selectedParent = ref(null);
const formMasterMenu = ref();
const user = useSessionUser();
const permissions = useMenuPermission();
const permissionKey = computed(
  () =>
    `${permissions.value.canView}-${permissions.value.canInsert}-${permissions.value.canUpdate}-${permissions.value.canDelete}-${permissions.value.canApprove}`,
);
const modalMenu = ref();
const columns = MasterMenuDatatable(permissions);

const loadMenu = async () => {
  loading.value = true;

  try {
    const response = await MasterMenuService.loadDataMasterMenu();
    await new Promise((resolve) => setTimeout(resolve, 1000));

    dataMasterMenu.value = response.dataMasterMenu;
    parentMenu.value = response.parentMenu;
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const onEdit = async (id) => {
  if (!permissions.value.canUpdate) return;
  try {
    const response = await MasterMenuService.getEditData(id);
    openModal();
    formMasterMenu.value.idMenu.value = response.idMenu;
    formMasterMenu.value.namaMenu.value = response.namaMenu;
    formMasterMenu.value.urlMenu.value = response.urlMenu;
    formMasterMenu.value.sortOrder.value = response.sortOrder;
    formMasterMenu.value.showMenu.value = response.showMenu;
    selectedParent.value = response.parentMenu;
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
    const response = await MasterMenuService.deleteData(id);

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

const handleSubmit = async () => {
  try {
    loading.value = true;
    const formData = new FormData(formMasterMenu.value);
    const idMenu = formData.get("idMenu");
    const data = {
      namaMenu: formData.get("namaMenu"),
      urlMenu: formData.get("urlMenu"),
      sortOrder: formData.get("sortOrder"),
      parentMenu: selectedParent.value?.id_menu ?? 0,
      showMenu: formData.get("showMenu"),
    };

    if (idMenu) {
      data.updatedBy = user.value.nama_lengkap;
    } else {
      data.createdBy = user.value.nama_lengkap;
      data.createdAt = new Date().toISOString().slice(0, 19).replace("T", " ");
    }

    const response = await MasterMenuService.submitAddorEdit(idMenu, data);

    toast.success(response.responseMessage);
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    closeModal();
    loading.value = false;
    refreshData();
  }
};

const onView = (id) => {
  if (!permissions.value.canView) return;
  toast.info(`Menampilkan detail untuk menu ID: ${id}`);
};

const onApprove = (id) => {
  if (!permissions.value.canApprove) return;
  toast.success(`Berhasil menyetujui menu ID: ${id}`);
};

const openModal = () => {
  if (!permissions.value.canInsert && !permissions.value.canUpdate) return;
  modalMenu.value.show();
};

const closeModal = () => {
  formMasterMenu.value.reset();
  selectedParent.value = null;
  modalMenu.value.hide();
};

const refreshData = () => {
  loadMenu();
};

onMounted(() => {
  loadMenu();
});
</script>

<template>
  <Modal
    :id="'modalMenu'"
    ref="modalMenu"
    title="Tambah/Edit Master Menu"
    size="lg"
  >
    <form
      id="formMasterMenu"
      ref="formMasterMenu"
      @submit.prevent="handleSubmit"
    >
      <input type="text" name="idMenu" id="idMenu" hidden />
      <div class="mb-3">
        <label>Nama Menu</label>
        <input
          type="text"
          class="form-control"
          name="namaMenu"
          id="namaMenu"
          placeholder="Masukkan Nama Menu"
          autocomplete="off"
          required
        />
      </div>

      <div class="mb-3">
        <label>URL</label>
        <input
          type="text"
          class="form-control"
          name="urlMenu"
          id="urlMenu"
          placeholder="Masukkan URL Menu"
          autocomplete="off"
          required
        />
      </div>

      <div class="mb-3">
        <label>Sort Order</label>
        <input
          type="number"
          class="form-control"
          name="sortOrder"
          id="sortOrder"
          placeholder="Masukkan Urutan Menu"
          autocomplete="off"
          required
        />
      </div>

      <div class="mb-3">
        <label>Parent Menu</label>
        <Multiselect
          v-model="selectedParent"
          :options="parentMenu"
          label="nama_menu"
          track-by="id_menu"
          placeholder="Pilih Parent Menu"
          required
        />
      </div>

      <div class="mb-3">
        <label>Show Menu?</label>
        <div class="d-flex gap-2">
          <div class="form-check">
            <input
              class="form-check-input"
              type="radio"
              name="showMenu"
              id="showMenu"
              value="1"
              checked
            />
            <label class="form-check-label" for="showMenu"> Ya </label>
          </div>
          <div class="form-check">
            <input
              class="form-check-input"
              type="radio"
              name="showMenu"
              id="showMenu"
              value="0"
            />
            <label class="form-check-label" for="showMenu"> Tidak </label>
          </div>
        </div>
      </div>
    </form>

    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="formMasterMenu" class="btn btn-primary">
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
          <h5 class="mb-0 fw-bold text-dark">List Master Menu</h5>
          <!-- <small class="text-muted"
            >Kelola struktur navigasi dan hak akses menu portal</small
          > -->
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
        badgeText="Admin Portal"
        :showCreate="permissions.canInsert"
        createText="Tambah Menu Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        :data="dataMasterMenu"
        :columns="columns"
        title="Export Data Master Menu"
        @edit="onEdit"
        @delete="onDelete"
        @view="onView"
        @approve="onApprove"
      />
    </div>
  </div>
</template>
