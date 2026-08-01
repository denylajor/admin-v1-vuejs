<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import Multiselect from "vue-multiselect";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import {
  getAllMasterMenu,
  getParentMenu,
  createMasterMenu,
  deleteMasterMenu,
  getMasterMenuById,
  updateMasterMenu,
} from "../../api/MasterMenu/MasterMenuApi.js";
import { MasterMenuDatatable } from "./components/MasterMenuDatatable.js";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import Modal from "../../components/Modal/Modal.vue";
import { useSessionUser } from "../../composables/useSessionUser.js";
import swal from "../../components/Swal/swal.js";

const toast = useToast();
const loading = ref(false);
const dataMasterMenu = ref([]);
const parentMenu = ref([]);
const selectedParent = ref();
const formMasterMenu = ref();
const user = useSessionUser();
const modalMenu = ref();
const columns = MasterMenuDatatable();

const loadMenu = async () => {
  loading.value = true;

  await new Promise((resolve) => setTimeout(resolve, 1000));
  try {
    const responseMasterMenu = await getAllMasterMenu();
    const respnsoneParent = await getParentMenu();
    dataMasterMenu.value = responseMasterMenu.data;
    parentMenu.value = [
      {
        id_menu: 0,
        nama_menu: "-",
      },
      ...respnsoneParent.data,
    ];
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const openModal = () => {
  modalMenu.value.show();
};

const closeModal = () => {
  modalMenu.value.hide();
};

const onEdit = async (id) => {
  try {
    const responseMasterMenu = await getMasterMenuById(id);
    openModal();
    formMasterMenu.value.idMenu.value = responseMasterMenu.data.id_menu;
    formMasterMenu.value.namaMenu.value = responseMasterMenu.data.nama_menu;
    formMasterMenu.value.urlMenu.value = responseMasterMenu.data.url_menu;
    formMasterMenu.value.sortOrder.value = responseMasterMenu.data.sort_order;
    formMasterMenu.value.showMenu.value = responseMasterMenu.data.show_menu;
    selectedParent.value = [
      {
        id_menu: responseMasterMenu.data.parent_id,
        nama_menu: responseMasterMenu.data.parent_menu,
      },
    ];
  } catch (err) {
    toast.error("Data gagal diambil");
  }
};

const onDelete = async (id) => {
  const result = await swal.fire({
    title: "Hapus Data Ini?",
    text: "Apakah anda yakin ingin menghapus data ini ?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
  });

  try {
    if (result.isConfirmed) {
      const responseDelete = await deleteMasterMenu(id);
      toast.success(responseDelete.responseMessage);
    }
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    refreshData();
  }
};

const onView = (id) => {
  toast.info(`Menampilkan detail untuk menu ID: ${id}`);
};

const onApprove = (id) => {
  toast.success(`Berhasil menyetujui menu ID: ${id}`);
};

const handleSubmit = async () => {
  closeModal();
  try {
    loading.value = true;
    const formData = new FormData(formMasterMenu.value);

    const idMenu = formData.get("idMenu");
    let responseMenu;

    if (idMenu) {
      const data = {
        namaMenu: formData.get("namaMenu"),
        urlMenu: formData.get("urlMenu"),
        sortMenu: formData.get("sortOrder"),
        parentMenu: selectedParent.value?.id_menu ?? 0,
        showMenu: formData.get("showMenu"),
        updatedBy: user.value.nama_lengkap,
      };
      responseMenu = await updateMasterMenu(idMenu, data);
    } else {
      const data = {
        namaMenu: formData.get("namaMenu"),
        urlMenu: formData.get("urlMenu"),
        sortMenu: formData.get("sortOrder"),
        parentMenu: selectedParent.value?.id_menu ?? 0,
        showMenu: formData.get("showMenu"),
        createdBy: user.value.nama_lengkap,
        createdAt: new Date().toISOString().slice(0, 19).replace("T", " "),
      };
      responseMenu = await createMasterMenu(data);
    }
    toast.success(responseMenu.responseMessage);
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    refreshData();
    loading.value = false;
  }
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
    variant="spinner"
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
        @edit="onEdit"
        @delete="onDelete"
        @view="onView"
        @approve="onApprove"
      />
    </div>
  </div>
</template>
