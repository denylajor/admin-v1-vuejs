<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import swal from "../../components/Swal/swal.js";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import { MasterUserService } from "../../service/MasterUser/MasterUserService.js";
import { MasterUserDatatable } from "./components/MasterUserDatatables.js";
import { useSessionUser } from "../../composables/useSessionUser.js";
import {
  useMenuPermission,
  usePermissionKey,
} from "../../composables/usePermission.js";
import Modal from "../../components/Modal/Modal.vue";
import Multiselect from "vue-multiselect";
import { RoleUser } from "../../middleware/RoleUser/RoleUser.js";

const route = useRoute();
const loading = ref(false);
const toast = useToast();
const usernameValue = ref("");
const usernameError = ref("");
const usernameAvailable = ref(false);
const checkingUsername = ref(false);
const dataMasterUser = ref([]);
const dataJabatan = ref([]);
const dataUnitKerja = ref([]);
const dataKelamin = ref([
  {
    id: "L",
    jenis: "Laki - Laki",
  },
  {
    id: "P",
    jenis: "Perempuan",
  },
]);
const selectedUnitKerja = ref(null);
const selectedJabatan = ref(null);
const selectedJenisKelamin = ref(null);
const permissions = useMenuPermission();
const permissionKey = usePermissionKey(permissions);
const columns = MasterUserDatatable(permissions);
const modalUser = ref();
const formMasterUser = ref();
const user = useSessionUser();

let debounceTimer = null;

const loadMenu = async () => {
  loading.value = true;

  try {
    //TODO: BUAT API UNTUK ROLE USER PER MENU
    const response = await MasterUserService.loadDataMasterUserService();
    await RoleUser.cekPermissionMenu(route.path);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dataMasterUser.value = response.dataUser;
    dataJabatan.value = response.dataJabatan;
    dataUnitKerja.value = response.dataUker;
  } catch {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const onEdit = async (id) => {
  if (!permissions.value.canUpdate) return;
  try {
    const response = await MasterUserService.getEditData(id);
    openModal();
    formMasterUser.value.idUser.value = response.data.id_user;
    selectedJabatan.value = {
      id_jabatan: response.data.id_jabatan,
      nama_divisi: response.data.nama_divisi,
      nama_bagian: response.data.nama_bagian,
      nama_jabatan: response.data.nama_jabatan,
    };
    formMasterUser.value.username.value = response.data.username;
    formMasterUser.value.namaLengkap.value = response.data.nama_lengkap;
    formMasterUser.value.pn.value = response.data.pn;
    formMasterUser.value.noTelp.value = response.data.no_telp;
    formMasterUser.value.email.value = response.data.email;
    selectedJenisKelamin.value = {
      id: response.data.jenis_kelamin,
      jenis: response.data.jenis_kelamin == "L" ? "Laki - Laki" : "Perempuan",
    };
    selectedUnitKerja.value = {
      id_unitkerja: response.data.id_unitkerja,
      nama_unitkerja: response.data.nama_unitkerja,
    };
    formMasterUser.value.alamat.value = response.data.alamat;
  } catch (err) {
    toast.error("Data gagal diambil");
  }
};

const handleSubmit = async () => {
  try {
    loading.value = true;
    const formData = new FormData(formMasterUser.value);
    const idUser = formData.get("idUser");
    const data = {
      idJabatan: selectedJabatan.value?.id_jabatan,
      username: formData.get("username"),
      password: formData.get("password"),
      namaLengkap: formData.get("namaLengkap"),
      pn: formData.get("pn"),
      noTelp: formData.get("noTelp"),
      email: formData.get("email"),
      idUnitKerja: selectedUnitKerja.value?.id_unitkerja ?? 0,
      jenisKelamin: selectedJenisKelamin.value?.id ?? "L",
      alamat: formData.get("alamat"),
    };

    if (idUser) {
      data.updatedBy = user.value.nama_lengkap;
    } else {
      data.createdBy = user.value.nama_lengkap;
      data.createdAt = new Date().toISOString().slice(0, 19).replace("T", " ");
    }

    const response = await MasterUserService.submitAddorEdit(idUser, data);
    toast.success(response.responseMessage);
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    closeModal();
    loading.value = false;
    refreshData();
  }
};

const cekUsername = (event) => {
  const value = event.target.value.trim();
  usernameValue.value = value;
  usernameError.value = "";

  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(async () => {
    checkingUsername.value = true;
    try {
      const res = await MasterUserService.cekUsername(value);

      if (res.success) {
        usernameAvailable.value = true;
      } else {
        usernameError.value = res.responseMessage;
        event.target.value = "";
      }
    } catch (err) {
      usernameError.value = "Gagal mengecek username";
    } finally {
      checkingUsername.value = false;
    }
  }, 500);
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
    const response = await MasterUserService.deleteUser(id);

    toast.success("Data berhasil dihapus");
    refreshData();
  } catch (err) {
    toast.error("Data gagal dihapus");
  } finally {
    loading.value = false;
  }
};

const customLabelJabatan = (option) => {
  return `${option.nama_divisi} | ${option.nama_bagian} | ${option.nama_jabatan}`;
};

const openModal = () => {
  modalUser.value.show();
};

const closeModal = () => {
  formMasterUser.value.reset();
  selectedJabatan.value = null;
  modalUser.value.hide();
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

const refreshData = () => {
  loadMenu();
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
    size="xl"
  >
    <form
      id="formMasterUser"
      ref="formMasterUser"
      @submit.prevent="handleSubmit"
    >
      <input type="text" name="idUser" id="idUser" hidden />
      <div class="mb-3">
        <label>Pilih Jabatan</label>
        <Multiselect
          v-model="selectedJabatan"
          :options="dataJabatan"
          :custom-label="customLabelJabatan"
          track-by="id_jabatan"
          placeholder="Pilih Jabatan"
          required
        />
      </div>

      <div class="row">
        <div class="col-md-6 mb-3">
          <label>Username</label>
          <input
            type="text"
            class="form-control"
            name="username"
            id="username"
            placeholder="Masukkan Username"
            autocomplete="off"
            min="5"
            @change="cekUsername"
            required
          />
          <small v-if="checkingUsername" class="text-muted"
            >Mengecek username...</small
          >
          <div v-if="usernameError" class="invalid-feedback d-block">
            {{ usernameError }}
          </div>
        </div>

        <div class="col-md-6 mb-3">
          <label>Password</label>
          <input
            type="password"
            class="form-control"
            name="password"
            min="8"
            id="password"
            placeholder="Masukkan Password *default (123456)"
            autocomplete="off"
          />
        </div>
      </div>

      <div class="row">
        <div class="col-md-6 mb-3">
          <label>Nama Lengkap</label>
          <input
            type="text"
            class="form-control"
            name="namaLengkap"
            id="namaLengkap"
            placeholder="Masukkan Nama User"
            autocomplete="off"
            required
          />
        </div>

        <div class="col-md-6 mb-3">
          <label>Personal Number</label>
          <input
            type="number"
            class="form-control"
            name="pn"
            id="pn"
            placeholder="Masukkan Personal Number"
            autocomplete="off"
            required
          />
        </div>

        <div class="col-md-6 mb-3">
          <label>No Telp</label>
          <input
            type="number"
            class="form-control"
            name="noTelp"
            id="noTelp"
            placeholder="Masukkan No Telpon"
            autocomplete="off"
            required
          />
        </div>

        <div class="col-md-6 mb-3">
          <label>Email</label>
          <input
            type="email"
            class="form-control"
            name="email"
            id="email"
            placeholder="Masukkan Email"
            autocomplete="off"
            required
          />
        </div>

        <div class="col-md-6 mb-3">
          <label>Unit Kerja</label>
          <Multiselect
            v-model="selectedUnitKerja"
            :options="dataUnitKerja"
            label="nama_unitkerja"
            track-by="id_unitkerja"
            placeholder="Pilih Unit Kerja"
            required
          />
        </div>

        <div class="col-md-6 mb-3">
          <label>Jenis Kelamin</label>
          <Multiselect
            v-model="selectedJenisKelamin"
            :options="dataKelamin"
            label="jenis"
            track-by="id"
            placeholder="Pilih Jenis Kelamin"
            required
          />
        </div>
      </div>

      <div class="mb-3">
        <label>Alamat</label>
        <textarea
          type="text"
          class="form-control"
          name="alamat"
          id="alamat"
          placeholder="Masukkan Alamat"
          autocomplete="off"
          required
        ></textarea>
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
        :showCreate="permissions.canInsert"
        createText="Tambah User Baru"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        title="Export Data Master User"
        :data="dataMasterUser"
        :columns="columns"
        @edit="onEdit"
        @delete="onDelete"
        @custom="customBtn"
      />
    </div>
  </div>
</template>
