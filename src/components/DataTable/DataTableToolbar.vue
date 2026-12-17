<script setup>
defineProps({
  title: {
    type: String,
    default: "",
  },

  showCreate: {
    type: Boolean,
    default: false,
  },

  createText: {
    type: String,
    default: "Tambah Data",
  },

  badgeText: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["create", "refresh"]);
</script>

<template>
  <div
    class="datatable-toolbar-wrapper d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 p-2 px-3 rounded-2"
  >
    <!-- <div class="d-flex align-items-center gap-2">
      <div v-if="title" class="d-flex align-items-center gap-2">
        <div class="toolbar-icon-badge">
          <i class="bx bx-list-ul"></i>
        </div>
        <div>
          <h6 class="toolbar-title mb-0 fw-bold">{{ title }}</h6>
          <small class="text-muted" style="font-size: 0.78rem"
            >Manajemen dan pemrosesan data terpadu</small
          >
        </div>
      </div>
      <span
        v-if="badgeText"
        class="badge bg-label-primary rounded-pill px-3 py-1 ms-1"
      >
        {{ badgeText }}
      </span>
    </div> -->

    <!-- <div class="d-flex align-items-center gap-2 ms-auto"> -->
    <div class="d-flex align-items-center gap-2">
      <button
        class="btn btn-modern-refresh d-flex align-items-center gap-1 px-2 py-1"
        @click="$emit('refresh')"
        title="Muat Ulang Data"
      >
        <i class="bx bx-refresh fs-6 icon-refresh"></i>
        <span>Refresh</span>
      </button>

      <button
        v-if="showCreate"
        class="btn btn-modern-create d-flex align-items-center gap-1 px-3 py-1"
        @click="$emit('create')"
      >
        <i class="bx bx-plus-circle fs-6"></i>
        <span class="fw-semibold">{{ createText }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.datatable-toolbar-wrapper {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  box-shadow: none;
}

.toolbar-icon-badge {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(0, 58, 112, 0.08);
  color: #003a70;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
}

.toolbar-title {
  color: #1e293b;
  letter-spacing: -0.2px;
}

.btn-modern-refresh {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #475569;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-modern-refresh:hover {
  background: #f1f5f9;
  border-color: #94a3b8;
  color: #003a70;
  transform: translateY(-1px);
}

.btn-modern-refresh:hover .icon-refresh {
  animation: spinRefresh 0.6s linear;
}

.btn-modern-create {
  background: linear-gradient(135deg, #003a70 0%, #0056b3 100%);
  border: none;
  color: #ffffff;
  border-radius: 7px;
  font-size: 0.78rem;
  transition: all 0.2s ease;
  box-shadow: none !important;
}

.btn-modern-create:hover {
  background: linear-gradient(135deg, #002d57 0%, #00448f 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 58, 112, 0.35) !important;
  color: #ff9e1b;
}

@keyframes spinRefresh {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
