<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import {
  getMasterUnitKerja,
  deleteMasterUnitKerja,
  updateMasterUnitKerja,
  getMasterUnitKerjaById,
  createMasterUnitKerja,
} from "../../api/MasterUnitKerja/MasterUnitKerjaApi.js";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import DataTable from "../../components/DataTable/DataTable.vue";
import { MasterUnitKerjaDatatable } from "./components/MasterUnitKerjaDatatable.js";
import Modal from "../../components/Modal/Modal.vue";
import Multiselect from "vue-multiselect";
import swal from "../../components/Swal/swal.js";
import { useSessionUser } from "../../composables/useSessionUser.js";
import { MasterUnitkerjaService } from "../../service/MasterUnitkerja/MasterUnitkerjaService.js";

const toast = useToast();
const user = useSessionUser();
const loading = ref(false);
const dataMasterUnitKerja = ref([]);
const columns = MasterUnitKerjaDatatable();
const modalUnitKerja = ref();
const formMasterUnitKerja = ref();
const groupUker = ref([
  {
    idGroup: 1,
    namaGroup: "Kantor Pusat",
  },
  {
    idGroup: 2,
    namaGroup: "Konvensional",
  },
  {
    idGroup: 3,
    namaGroup: "Kolaborasi",
  },
]);
const selectedGroupUker = ref();

const loadUnitKerja = async () => {
  loading.value = true;

  try {
    const response = await MasterUnitkerjaService.loadDataMasterUnitkerja();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dataMasterUnitKerja.value = response.data;
  } catch (error) {
    toast.error("Data Gagal Diambil");
  } finally {
    loading.value = false;
  }
};

const openModal = () => {
  modalUnitKerja.value.show();
};

const closeModal = () => {
  modalUnitKerja.value.hide();
  formMasterUnitKerja.value.reset();
};

const handleSubmit = async () => {
  closeModal();
  loading.value = true;

  try {
    const formData = new FormData(formMasterUnitKerja.value);
    const idUnitKerja = formData.get("idUnitKerja");
    let responseUnitKerja;

    if (idUnitKerja) {
      const data = {
        namaUker: formData.get("namaUnitKerja"),
        kodeUker: formData.get("kodeUker"),
        groupUker: selectedGroupUker.value?.idGroup ?? 1,
        updatedBy: user.value.nama_lengkap,
      };
      responseUnitKerja = await updateMasterUnitKerja(idUnitKerja, data);
    } else {
      const data = {
        namaUker: formData.get("namaUnitKerja"),
        groupUker: selectedGroupUker.value?.idGroup ?? 1,
        kodeUker: formData.get("kodeUker"),
        createdBy: user.value.nama_lengkap,
        createdAt: new Date().toISOString().slice(0, 19).replace("T", " "),
      };
      responseUnitKerja = await createMasterUnitKerja(data);
    }
    toast.success(responseUnitKerja.responseMessage);
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    refreshData();
    loading.value = false;
  }
};

const onView = (id) => {
  toast.info(`Menampilkan detail untuk Unit Kerja ID: ${id}`);
};

const onApprove = (id) => {
  toast.success(`Berhasil menyetujui Unit Kerja ID: ${id}`);
};

const onEdit = async (id) => {
  try {
    const response = await MasterUnitkerjaService.getEditData(id);
    openModal();

    formMasterUnitKerja.value.idUnitKerja.value = response.idUnitKerja;
    formMasterUnitKerja.value.namaUnitKerja.value = response.namaUnitKerja;
    formMasterUnitKerja.value.kodeUker.value = response.kodeUker;
    selectedGroupUker.value = [
      {
        namaGroup: response.groupUnitKerja,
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
      const responseDelete = await deleteMasterUnitKerja(id);
      toast.success(responseDelete.responseMessage);
    }
  } catch (err) {
    toast.error("Data Unit Kerja Dagal Di Hapus");
  } finally {
    refreshData();
  }
};

const refreshData = () => {
  loadUnitKerja();
};

onMounted(() => {
  loadUnitKerja();
});
</script>

<template>
  <Modal
    :id="'modalUnitKerja'"
    ref="modalUnitKerja"
    title="Tambah/Edit Master Unit Kerja"
    size="lg"
  >
    <form
      id="formMasterUnitKerja"
      ref="formMasterUnitKerja"
      @submit.prevent="handleSubmit"
    >
      <input type="text" name="idUnitKerja" id="idUnitKerja" hidden />
      <div class="mb-3">
        <label>Nama Unit Kerja</label>
        <input
          type="text"
          class="form-control"
          name="namaUnitKerja"
          id="namaUnitKerja"
          placeholder="Masukkan Nama Unit Kerja"
          autocomplete="off"
          required
        />
      </div>

      <div class="mb-3">
        <label>Kode Unit Kerja</label>
        <input
          type="text"
          class="form-control"
          name="kodeUker"
          id="kodeUker"
          placeholder="Masukkan Nama Unit Kerja"
          autocomplete="off"
          required
        />
      </div>

      <div class="mb-3">
        <label>Group Unit Kerja</label>
        <Multiselect
          v-model="selectedGroupUker"
          :options="groupUker"
          label="namaGroup"
          track-by="idGroup"
          placeholder="Pilih Group Unit Kerja"
        />
      </div>
    </form>

    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="formMasterUnitKerja" class="btn btn-primary">
        Simpan
      </button>
    </template>
  </Modal>

  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Master Unit Kerja..."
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
          <h5 class="mb-0 fw-bold text-dark">List Master Unit Kerja</h5>
          <!-- <small class="text-muted"
            >Kelola struktur navigasi dan hak akses menu portal</small
          > -->
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataMasterUnitKerja.length }} Unit Kerja</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Menu Tersistem"
        badgeText="Admin Portal"
        :showCreate="true"
        createText="Tambah Unit Kerja"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :data="dataMasterUnitKerja"
        :columns="columns"
        title="Export Data Master Unit Kerja"
        @edit="onEdit"
        @delete="onDelete"
        @view="onView"
        @approve="onApprove"
      />
    </div>
  </div>
</template>
