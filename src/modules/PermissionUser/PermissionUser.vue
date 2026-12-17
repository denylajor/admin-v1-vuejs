<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import { MasterJabatanService } from "../../service/MasterJabatan/MasterJabatanService.js";
import { PermissionUserDatatables } from "./components/PermissionUserDatatables.js";
import {
  useMenuPermission,
  usePermissionKey,
} from "../../composables/usePermission.js";

const router = useRouter();
const toast = useToast();
const loading = ref(false);
const dataPermissionUser = ref([]);
const permissions = useMenuPermission();
const permissionKey = usePermissionKey(permissions);
const columns = PermissionUserDatatables(permissions);

const loadData = async () => {
  loading.value = true;

  try {
    const response = await MasterJabatanService.loadDataMasterJabatan();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dataPermissionUser.value = response.dataJabatan;
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const onView = async (id) => {
  router.push(`/admin-v1/PermissionUser/SettingPermission/${id}`);
};

const customBtn = async (id, flag) => {
  if (!permissions.value.canUpdate) return;
  router.push(`/admin-v1/PermissionUser/SettingPermission/${id}/${flag}`);
};

const refreshData = () => {
  loadData();
};

onMounted(() => {
  loadData();
});
</script>

<template>
  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Permission User..."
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
          <h5 class="mb-0 fw-bold text-dark">List Permission User</h5>
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataPermissionUser.length }} Jabatan</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Menu Tersistem"
        badgeText="Admin Portal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        :data="dataPermissionUser"
        :columns="columns"
        title="Export Data Permission User"
        @view="onView"
        @custom="customBtn"
      />
    </div>
  </div>
</template>
