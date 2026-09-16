<script setup>
import { computed } from "vue";
import DataTable from "datatables.net-vue3";
import DataTablesCore from "datatables.net-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css";
import "datatables.net-buttons-bs5";
import "datatables.net-buttons-bs5/css/buttons.bootstrap5.min.css";
import "datatables.net-buttons/js/buttons.html5";
import "datatables.net-buttons/js/buttons.print";
import JSZip from "jszip";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

window.JSZip = JSZip;

pdfMake.vfs = pdfFonts.vfs;

DataTable.use(DataTablesCore);

const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },

  columns: {
    type: Array,
    default: () => [],
  },

  title: {
    type: String,
    default: "Export",
  },
});

const emit = defineEmits(["edit", "delete", "view", "approve", "custom"]);

const handleTableActionClick = (event) => {
  const editBtn = event.target.closest(".btn-edit, .action-btn-edit");
  const deleteBtn = event.target.closest(".btn-delete, .action-btn-delete");
  const viewBtn = event.target.closest(".btn-view, .action-btn-view");
  const approveBtn = event.target.closest(".btn-approve, .action-btn-approve");
  const customBtn = event.target.closest(".btn-custom, .action-btn-custom");

  if (editBtn) {
    const id = editBtn.getAttribute("data-id");
    emit("edit", id, event);
  } else if (deleteBtn) {
    const id = deleteBtn.getAttribute("data-id");
    emit("delete", id, event);
  } else if (viewBtn) {
    const id = viewBtn.getAttribute("data-id");
    emit("view", id, event);
  } else if (approveBtn) {
    const id = approveBtn.getAttribute("data-id");
    emit("approve", id, event);
  } else if (customBtn) {
    const id = customBtn.getAttribute("data-id");
    const flag = customBtn.getAttribute("data-flag");
    const x = customBtn.getAttribute("data-x");
    const y = customBtn.getAttribute("data-y");
    const z = customBtn.getAttribute("data-z");
    emit("custom", id, flag, x, y, z, event);
  }
};

const options = computed(() => ({
  responsive: true,
  autoWidth: false,
  pageLength: 10,
  lengthMenu: [
    [10, 25, 50, 100, 500, 1000],
    [10, 25, 50, 100, 500, 1000],
  ],
  ordering: true,
  searching: true,
  paging: true,
  info: true,
  language: {
    search: "",
    searchPlaceholder: "Cari data dengan cepat...",
    lengthMenu: "Tampilkan _MENU_ baris",
    zeroRecords:
      "<div class='py-4 text-center'><i class='bx bx-folder-open fs-1 text-muted mb-2 d-block'></i><span class='text-muted fw-semibold'>Tidak ditemukan data yang sesuai dengan pencarian Anda</span></div>",
    info: "Menampilkan <span class='fw-semibold text-dark'>_START_ - _END_</span> dari <span class='fw-semibold text-dark'>_TOTAL_</span> data",
    infoEmpty: "Menampilkan 0 dari 0 data",
    infoFiltered:
      "<small class='text-muted'>(disaring dari _MAX_ total data)</small>",
    paginate: {
      previous:
        "<i class='bx bx-chevron-left d-flex align-items-center fs-5'></i>",
      next: "<i class='bx bx-chevron-right d-flex align-items-center fs-5'></i>",
    },
  },

  dom:
    "<'row align-items-center justify-content-between pb-3 mb-3 gap-3 gap-md-0'<'col-12 col-md-auto d-flex flex-wrap align-items-center gap-2'lB><'col-12 col-md-auto d-flex justify-content-md-end mt-2 mt-md-0'f>>" +
    "<'row mb-3'<'col-12'<'modern-table-bordered-wrapper table-responsive'tr>>>" +
    "<'row align-items-center justify-content-between pt-2 mt-1 gap-3 gap-md-0'<'col-12 col-md-6 text-center text-md-start'i><'col-12 col-md-6 d-flex justify-content-center justify-content-md-end'p>>",

  buttons: [
    {
      extend: "excel",
      text: '<i class="bx bxs-file-export me-1 fs-6"></i> Excel',
      title: props.title,
      className: "btn btn-modern-excel btn-sm",
    },
    {
      extend: "pdf",
      text: '<i class="bx bxs-file-pdf me-1 fs-6"></i> PDF',
      title: props.title,
      className: "btn btn-modern-pdf btn-sm",
    },
    {
      extend: "print",
      text: '<i class="bx bx-printer me-1 fs-6"></i> Print',
      title: props.title,
      className: "btn btn-modern-print btn-sm",
    },
  ],
}));
</script>

<template>
  <div class="modern-datatable-container" @click="handleTableActionClick">
    <DataTable
      class="table table-hover table-striped align-middle modern-bgi-datatable w-100 mb-0"
      :data="data"
      :columns="columns"
      :options="options"
    />
  </div>
</template>

<style>
/* ========================================================
   MODERN BGI-CRO DATATABLE STYLING (THEME & BORDERS)
======================================================== */
.modern-datatable-container {
  font-family: inherit;
  color: #334155;
  width: 100%;
}

/* Outer Bordered Table Wrapper */
.modern-table-bordered-wrapper {
  border: 1px solid #cbd5e1 !important;
  border-radius: 12px !important;
  overflow-x: auto !important;
  overflow-y: hidden !important;
  box-shadow: 0 4px 18px rgba(0, 58, 112, 0.05) !important;
  background-color: #ffffff !important;
}

/* Table Base */
.modern-bgi-datatable {
  border-collapse: separate !important;
  border-spacing: 0 !important;
  width: 100% !important;
  margin-bottom: 0 !important;
}

/* Table Header */
.modern-bgi-datatable thead th {
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%) !important;
  color: #003a70 !important;
  font-weight: 700 !important;
  font-size: 0.82rem !important;
  text-transform: uppercase !important;
  letter-spacing: 0.6px !important;
  border-bottom: 2px solid #cbd5e1 !important;
  border-top: none !important;
  border-right: 1px solid #cbd5e1 !important;
  border-left: none !important;
  padding: 1.1rem 1.25rem !important;
  white-space: nowrap !important;
  vertical-align: middle !important;
}

.modern-bgi-datatable thead th:last-child {
  border-right: none !important;
}

/* Sorting indicators */
.modern-bgi-datatable thead th.sorting,
.modern-bgi-datatable thead th.sorting_asc,
.modern-bgi-datatable thead th.sorting_desc {
  cursor: pointer;
  position: relative;
  padding-right: 2.2rem !important;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.modern-bgi-datatable thead th.sorting:hover {
  background: #e2e8f0 !important;
}

.modern-bgi-datatable thead th.sorting_asc,
.modern-bgi-datatable thead th.sorting_desc {
  background: #e2e8f0 !important;
  color: #002d57 !important;
}

/* Table Body Cells */
.modern-bgi-datatable tbody td {
  /* padding: 1rem 1.25rem !important; */
  font-size: 0.88rem !important;
  font-weight: 500 !important;
  color: #334155 !important;
  border-bottom: 1px solid #e2e8f0 !important;
  border-right: 1px solid #e2e8f0 !important;
  border-top: none !important;
  border-left: none !important;
  vertical-align: middle !important;
  background-color: inherit;
}

.modern-bgi-datatable tbody td:last-child {
  border-right: none !important;
}

.modern-bgi-datatable tbody tr:last-child td {
  border-bottom: none !important;
}

/* Table Row Hover & Transitions */
.modern-bgi-datatable tbody tr {
  transition: all 0.2s ease !important;
  background-color: #ffffff !important;
}

.modern-bgi-datatable.table-striped > tbody > tr:nth-of-type(odd) > *,
.modern-bgi-datatable tbody tr:nth-of-type(odd) {
  background-color: #fafbfc !important;
}

.modern-bgi-datatable.table-striped > tbody > tr:nth-of-type(even) > *,
.modern-bgi-datatable tbody tr:nth-of-type(even) {
  background-color: #ffffff !important;
}

.modern-bgi-datatable tbody tr:hover > *,
.modern-bgi-datatable tbody tr:hover {
  background-color: rgba(0, 58, 112, 0.055) !important;
  color: #003a70 !important;
}

.modern-bgi-datatable tbody tr:hover td:first-child {
  box-shadow: inset 4px 0 0 #003a70 !important;
}

/* ========================================================
   CONTROLS: SEARCH, LENGTH MENU, EXPORT BUTTONS
======================================================== */
/* Search Filter Box */
.dataTables_wrapper .dataTables_filter input {
  border-radius: 10px !important;
  border: 1px solid #cbd5e1 !important;
  padding: 0.5rem 1.1rem 0.5rem 2.4rem !important;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2364748b' viewBox='0 0 16 16'%3E%3Cpath d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z'/%3E%3C/svg%3E");
  background-repeat: no-repeat !important;
  background-position: 0.85rem center !important;
  font-size: 0.88rem !important;
  color: #1e293b !important;
  background-color: #f8fafc !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.03) !important;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
  width: 260px !important;
}

.dataTables_wrapper .dataTables_filter input:focus {
  border-color: #003a70 !important;
  background-color: #ffffff !important;
  box-shadow: 0 0 0 4px rgba(0, 58, 112, 0.12) !important;
  outline: none !important;
  width: 310px !important;
}

/* Length Select Dropdown */
.dataTables_wrapper .dataTables_length label {
  font-size: 0.86rem !important;
  font-weight: 600 !important;
  color: #475569 !important;
  display: flex !important;
  align-items: center !important;
  gap: 0.5rem !important;
}

.dataTables_wrapper .dataTables_length select {
  border-radius: 8px !important;
  border: 1px solid #cbd5e1 !important;
  padding: 0.42rem 2.2rem 0.42rem 0.85rem !important;
  font-size: 0.86rem !important;
  font-weight: 600 !important;
  color: #003a70 !important;
  background-color: #f8fafc !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03) !important;
  margin: 0 0.4rem !important;
  cursor: pointer !important;
  transition: all 0.2s ease !important;
}

.dataTables_wrapper .dataTables_length select:focus,
.dataTables_wrapper .dataTables_length select:hover {
  border-color: #003a70 !important;
  background-color: #ffffff !important;
  box-shadow: 0 0 0 3px rgba(0, 58, 112, 0.1) !important;
  outline: none !important;
}

/* Export Buttons Styling */
.dt-buttons {
  display: inline-flex !important;
  gap: 0.5rem !important;
  margin-left: 0.5rem !important;
}

.dt-buttons .btn-modern-excel,
.dt-buttons .btn-modern-pdf,
.dt-buttons .btn-modern-print {
  border-radius: 8px !important;
  font-weight: 600 !important;
  font-size: 0.82rem !important;
  padding: 0.42rem 0.95rem !important;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
  display: inline-flex !important;
  align-items: center !important;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04) !important;
}

/* Excel */
.dt-buttons .btn-modern-excel {
  background: #f0fdf4 !important;
  color: #15803d !important;
  border: 1px solid #bbf7d0 !important;
}
.dt-buttons .btn-modern-excel:hover {
  background: #16a34a !important;
  color: #ffffff !important;
  border-color: #16a34a !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(22, 163, 74, 0.25) !important;
}

/* PDF */
.dt-buttons .btn-modern-pdf {
  background: #fef2f2 !important;
  color: #b91c1c !important;
  border: 1px solid #fecaca !important;
}
.dt-buttons .btn-modern-pdf:hover {
  background: #dc2626 !important;
  color: #ffffff !important;
  border-color: #dc2626 !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(220, 38, 38, 0.25) !important;
}

/* Print */
.dt-buttons .btn-modern-print {
  background: #f8fafc !important;
  color: #003a70 !important;
  border: 1px solid #cbd5e1 !important;
}
.dt-buttons .btn-modern-print:hover {
  background: #003a70 !important;
  color: #ffffff !important;
  border-color: #003a70 !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 58, 112, 0.25) !important;
}

/* ========================================================
   PAGINATION & INFO
======================================================== */
.dataTables_wrapper .dataTables_info {
  font-size: 0.86rem !important;
  color: #64748b !important;
  padding-top: 0 !important;
}

.dataTables_wrapper .dataTables_paginate .pagination {
  margin: 0 !important;
  display: flex !important;
  align-items: center !important;
  gap: 0.3rem !important;
}

.dataTables_wrapper .dataTables_paginate .pagination .page-item .page-link {
  border-radius: 8px !important;
  border: 1px solid #cbd5e1 !important;
  background-color: #ffffff !important;
  color: #334155 !important;
  font-weight: 600 !important;
  font-size: 0.86rem !important;
  padding: 0.4rem 0.8rem !important;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  min-width: 36px !important;
  height: 36px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03) !important;
}

.dataTables_wrapper
  .dataTables_paginate
  .pagination
  .page-item:hover:not(.active):not(.disabled)
  .page-link {
  background-color: #f1f5f9 !important;
  color: #003a70 !important;
  border-color: #94a3b8 !important;
  transform: translateY(-1px);
}

.dataTables_wrapper
  .dataTables_paginate
  .pagination
  .page-item.active
  .page-link {
  background: linear-gradient(135deg, #003a70 0%, #0056b3 100%) !important;
  border-color: #003a70 !important;
  color: #ffffff !important;
  box-shadow: 0 4px 10px rgba(0, 58, 112, 0.3) !important;
}

.dataTables_wrapper
  .dataTables_paginate
  .pagination
  .page-item.disabled
  .page-link {
  background-color: #f8fafc !important;
  color: #cbd5e1 !important;
  border-color: #e2e8f0 !important;
  cursor: not-allowed !important;
  box-shadow: none !important;
}

/* Table Responsive wrapper scrollbar styling */
.modern-table-bordered-wrapper::-webkit-scrollbar,
.dataTables_wrapper .table-responsive::-webkit-scrollbar {
  height: 8px;
}
.modern-table-bordered-wrapper::-webkit-scrollbar-track,
.dataTables_wrapper .table-responsive::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 0 0 12px 12px;
}
.modern-table-bordered-wrapper::-webkit-scrollbar-thumb,
.dataTables_wrapper .table-responsive::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}
.modern-table-bordered-wrapper::-webkit-scrollbar-thumb:hover,
.dataTables_wrapper .table-responsive::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* ========================================================
   ULTRA-MODERN TABLE ACTION BUTTONS (GLOBAL STYLING)
======================================================== */
.table-actions-group {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.32rem 0.55rem;
  background: rgba(248, 250, 252, 0.85);
  border: 1px solid rgba(203, 213, 225, 0.65);
  border-radius: 12px;
  box-shadow:
    inset 0 1px 2px rgba(255, 255, 255, 0.9),
    0 2px 8px rgba(15, 23, 42, 0.04);
  backdrop-filter: blur(10px);
  transition: all 0.25s ease;
}

.modern-bgi-datatable tbody tr:hover .table-actions-group {
  background: rgba(255, 255, 255, 0.95);
  border-color: rgba(148, 163, 184, 0.5);
  box-shadow:
    inset 0 1px 2px rgba(255, 255, 255, 1),
    0 4px 14px rgba(15, 23, 42, 0.07);
}

.table-action-btn {
  width: 36px;
  height: 36px;
  padding: 0 !important;
  border-radius: 9px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  font-size: 1.15rem !important;
  border: 1px solid transparent !important;
  cursor: pointer !important;
  position: relative;
  overflow: hidden;
  transition: all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
  outline: none !important;
  background-color: transparent;
  z-index: 1;
}

/* Shimmer Sweep Animation */
.table-action-btn .action-shimmer {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.45) 50%,
    transparent 100%
  );
  transition: none;
  z-index: -1;
}

.table-action-btn:hover .action-shimmer {
  animation: tableActionShimmerSweep 0.85s ease-out;
}

@keyframes tableActionShimmerSweep {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

.table-action-btn i {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
  pointer-events: none;
}

/* EDIT (Glass Amber/Gold) */
.table-action-btn.action-btn-edit {
  background: rgba(245, 158, 11, 0.12) !important;
  color: #d97706 !important;
  border-color: rgba(245, 158, 11, 0.3) !important;
  box-shadow: 0 2px 5px rgba(245, 158, 11, 0.06) !important;
}

.table-action-btn.action-btn-edit:hover {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;
  color: #ffffff !important;
  border-color: #f59e0b !important;
  transform: translateY(-3px) scale(1.08) !important;
  box-shadow: 0 6px 16px rgba(245, 158, 11, 0.4) !important;
}

.table-action-btn.action-btn-edit:hover i {
  transform: rotate(16deg) scale(1.18);
}

.table-action-btn.action-btn-edit:active {
  transform: translateY(-1px) scale(0.95) !important;
  box-shadow: 0 2px 6px rgba(245, 158, 11, 0.25) !important;
}

/* DELETE (Glass Rose/Crimson) */
.table-action-btn.action-btn-delete {
  background: rgba(239, 68, 68, 0.12) !important;
  color: #ef4444 !important;
  border-color: rgba(239, 68, 68, 0.3) !important;
  box-shadow: 0 2px 5px rgba(239, 68, 68, 0.06) !important;
}

.table-action-btn.action-btn-delete:hover {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;
  color: #ffffff !important;
  border-color: #ef4444 !important;
  transform: translateY(-3px) scale(1.08) !important;
  box-shadow: 0 6px 16px rgba(239, 68, 68, 0.4) !important;
}

.table-action-btn.action-btn-delete:hover i {
  animation: tableActionTrashTilt 0.45s ease-in-out;
}

.table-action-btn.action-btn-delete:active {
  transform: translateY(-1px) scale(0.95) !important;
  box-shadow: 0 2px 6px rgba(239, 68, 68, 0.25) !important;
}

@keyframes tableActionTrashTilt {
  0% {
    transform: rotate(0deg) scale(1);
  }
  25% {
    transform: rotate(-16deg) scale(1.18);
  }
  50% {
    transform: rotate(14deg) scale(1.18);
  }
  75% {
    transform: rotate(-8deg) scale(1.18);
  }
  100% {
    transform: rotate(0deg) scale(1.15);
  }
}

/* VIEW / DETAIL (Glass Sky/Sapphire) */
.table-action-btn.action-btn-view {
  background: rgba(14, 165, 233, 0.12) !important;
  color: #0284c7 !important;
  border-color: rgba(14, 165, 233, 0.3) !important;
  box-shadow: 0 2px 5px rgba(14, 165, 233, 0.06) !important;
}

.table-action-btn.action-btn-view:hover {
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%) !important;
  color: #ffffff !important;
  border-color: #0ea5e9 !important;
  transform: translateY(-3px) scale(1.08) !important;
  box-shadow: 0 6px 16px rgba(14, 165, 233, 0.4) !important;
}

.table-action-btn.action-btn-view:hover i {
  transform: scale(1.2);
}

.table-action-btn.action-btn-view:active {
  transform: translateY(-1px) scale(0.95) !important;
  box-shadow: 0 2px 6px rgba(14, 165, 233, 0.25) !important;
}

/* APPROVE / CHECK (Glass Emerald/Mint) */
.table-action-btn.action-btn-approve {
  background: rgba(16, 185, 129, 0.12) !important;
  color: #10b981 !important;
  border-color: rgba(16, 185, 129, 0.3) !important;
  box-shadow: 0 2px 5px rgba(16, 185, 129, 0.06) !important;
}

.table-action-btn.action-btn-approve:hover {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;
  color: #ffffff !important;
  border-color: #10b981 !important;
  transform: translateY(-3px) scale(1.08) !important;
  box-shadow: 0 6px 16px rgba(16, 185, 129, 0.4) !important;
}

.table-action-btn.action-btn-approve:hover i {
  transform: rotate(-12deg) scale(1.2);
}

.table-action-btn.action-btn-approve:active {
  transform: translateY(-1px) scale(0.95) !important;
  box-shadow: 0 2px 6px rgba(16, 185, 129, 0.25) !important;
}

/* ========================================================
   CUSTOM ACTION BUTTON
   Warna dapat diatur melalui CSS Variable
======================================================== */

.table-action-btn.action-btn-custom {
  background: color-mix(
    in srgb,
    var(--custom-color) 12%,
    transparent
  ) !important;

  color: var(--custom-color) !important;

  border-color: color-mix(
    in srgb,
    var(--custom-color) 30%,
    transparent
  ) !important;

  box-shadow: 0 2px 5px color-mix(in srgb, var(--custom-color) 8%, transparent) !important;

  transition: all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
}

.table-action-btn.action-btn-custom:hover {
  background: linear-gradient(
    135deg,
    var(--custom-color) 0%,
    var(--custom-hover-color) 100%
  ) !important;

  color: #ffffff !important;

  border-color: var(--custom-color) !important;

  transform: translateY(-3px) scale(1.08) !important;

  box-shadow: 0 6px 16px
    color-mix(in srgb, var(--custom-color) 40%, transparent) !important;
}

.table-action-btn.action-btn-custom:hover i {
  transform: scale(1.2);
}

.table-action-btn.action-btn-custom:active {
  transform: translateY(-1px) scale(0.95) !important;

  box-shadow: 0 2px 6px color-mix(in srgb, var(--custom-color) 25%, transparent) !important;
}
</style>
