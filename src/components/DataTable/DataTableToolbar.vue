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
    class="datatable-toolbar-wrapper d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 p-3 rounded-3"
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
        class="btn btn-modern-refresh d-flex align-items-center gap-1 px-3 py-2"
        @click="$emit('refresh')"
        title="Muat Ulang Data"
      >
        <i class="bx bx-refresh fs-5 icon-refresh"></i>
        <span>Refresh</span>
      </button>

      <button
        v-if="showCreate"
        class="btn btn-modern-create d-flex align-items-center gap-2 px-4 py-2 shadow-sm"
        @click="$emit('create')"
      >
        <i class="bx bx-plus-circle fs-5"></i>
        <span class="fw-semibold">{{ createText }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.datatable-toolbar-wrapper {
  background: linear-gradient(145deg, #f8fafc 0%, #ffffff 100%);
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 6px rgba(0, 58, 112, 0.03);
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
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  transition: all 0.25s ease;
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
  border-radius: 10px;
  font-size: 0.88rem;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(0, 58, 112, 0.25) !important;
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
