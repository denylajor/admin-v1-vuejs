<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import DataTable from "../../components/DataTable/DataTable.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";

const loading = ref(false);
const dataPermissionUser = ref([]);

const refreshData = () => {
  //   loadMenu();
};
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
          <h5 class="mb-0 fw-bold text-dark">List Master Menu</h5>
          <!-- <small class="text-muted"
            >Kelola struktur navigasi dan hak akses menu portal</small
          > -->
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataPermissionUser.length }} Menu</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar Menu Tersistem"
        badgeText="Admin Portal"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :data="dataPermissionUser"
        :columns="columns"
        title="Export Data Permission User"
        @edit="onEdit"
        @delete="onDelete"
        @view="onView"
        @approve="onApprove"
      />
    </div>
  </div>
</template>
