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

const options = computed(() => ({
  responsive: true,
  autoWidth: false,

  pageLength: 10,

  lengthMenu: [
    [10, 25, 50, 100],
    [10, 25, 50, 100],
  ],

  ordering: true,

  searching: true,

  paging: true,

  info: true,

  language: {
    search: "",
    searchPlaceholder: "Cari data dengan cepat...",
    lengthMenu: "Tampilkan _MENU_ baris",
    zeroRecords: "Tidak ditemukan data yang sesuai dengan pencarian Anda",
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
    "<'row align-items-center justify-content-between pb-3 border-bottom mb-3 gap-3 gap-md-0'<'col-12 col-md-auto d-flex flex-wrap align-items-center gap-2'lB><'col-12 col-md-auto d-flex justify-content-md-end mt-2 mt-md-0'f>>" +
    "<'row'<'col-12 table-responsive'tr>>" +
    "<'row align-items-center justify-content-between pt-3 border-top mt-3 gap-3 gap-md-0'<'col-12 col-md-6 text-center text-md-start'i><'col-12 col-md-6 d-flex justify-content-center justify-content-md-end'p>>",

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
  <div class="modern-datatable-container">
    <DataTable
      class="table table-hover align-middle modern-bgi-datatable w-100"
      :data="data"
      :columns="columns"
      :options="options"
    />
  </div>
</template>

<style>
/* ========================================================
   MODERN bgi-CRO DATATABLE STYLING (GLOBAL & DEEP)
======================================================== */
.modern-datatable-container {
  font-family: inherit;
  color: #334155;
}

/* Table Header */
.modern-bgi-datatable thead th {
  background: #f8fafc !important;
  color: #003a70 !important;
  font-weight: 700 !important;
  font-size: 0.82rem !important;
  text-transform: uppercase !important;
  letter-spacing: 0.5px !important;
  border-bottom: 2px solid #e2e8f0 !important;
  border-top: none !important;
  padding: 1rem 1.25rem !important;
  white-space: nowrap !important;
  vertical-align: middle !important;
}

/* Sorting indicators */
.modern-bgi-datatable thead th.sorting,
.modern-bgi-datatable thead th.sorting_asc,
.modern-bgi-datatable thead th.sorting_desc {
  cursor: pointer;
  position: relative;
}

/* Table Body Cells */
.modern-bgi-datatable tbody td {
  padding: 1rem 1.25rem !important;
  font-size: 0.9rem !important;
  color: #334155 !important;
  border-bottom: 1px solid #f1f5f9 !important;
  border-top: none !important;
  border-left: none !important;
  border-right: none !important;
  vertical-align: middle !important;
}

/* Table Row Hover & Transitions */
.modern-bgi-datatable tbody tr {
  transition: all 0.2s ease !important;
  background-color: #ffffff !important;
}

.modern-bgi-datatable tbody tr:hover {
  background-color: rgba(0, 58, 112, 0.035) !important;
}

/* Striped overrides to keep it clean */
.modern-bgi-datatable.table-striped > tbody > tr:nth-of-type(odd) > * {
  background-color: transparent !important;
  box-shadow: none !important;
}

/* ========================================================
   CONTROLS: SEARCH, LENGTH MENU, EXPORT BUTTONS
======================================================== */
/* Search Filter Box */
.dataTables_wrapper .dataTables_filter input {
  border-radius: 25px !important;
  border: 1px solid #cbd5e1 !important;
  padding: 0.48rem 1.1rem 0.48rem 2.4rem !important;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2364748b' viewBox='0 0 16 16'%3E%3Cpath d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z'/%3E%3C/svg%3E");
  background-repeat: no-repeat !important;
  background-position: 0.9rem center !important;
  font-size: 0.86rem !important;
  color: #1e293b !important;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02) !important;
  transition: all 0.25s ease !important;
  width: 250px !important;
}

.dataTables_wrapper .dataTables_filter input:focus {
  border-color: #003a70 !important;
  box-shadow: 0 0 0 4px rgba(0, 58, 112, 0.12) !important;
  outline: none !important;
  width: 290px !important;
}

/* Length Select Dropdown */
.dataTables_wrapper .dataTables_length select {
  border-radius: 10px !important;
  border: 1px solid #cbd5e1 !important;
  padding: 0.38rem 2.2rem 0.38rem 0.85rem !important;
  font-size: 0.86rem !important;
  color: #334155 !important;
  background-color: #ffffff !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02) !important;
  margin: 0 0.4rem !important;
}

/* Export Buttons Styling */
.dt-buttons {
  display: inline-flex !important;
  gap: 0.4rem !important;
}

.dt-buttons .btn-modern-excel,
.dt-buttons .btn-modern-pdf,
.dt-buttons .btn-modern-print {
  border-radius: 8px !important;
  font-weight: 600 !important;
  font-size: 0.82rem !important;
  padding: 0.4rem 0.9rem !important;
  transition: all 0.2s ease !important;
  display: inline-flex !important;
  align-items: center !important;
  box-shadow: none !important;
}

/* Excel */
.dt-buttons .btn-modern-excel {
  background: rgba(40, 199, 111, 0.1) !important;
  color: #28c76f !important;
  border: 1px solid rgba(40, 199, 111, 0.3) !important;
}
.dt-buttons .btn-modern-excel:hover {
  background: #28c76f !important;
  color: #ffffff !important;
  transform: translateY(-1px);
}

/* PDF */
.dt-buttons .btn-modern-pdf {
  background: rgba(234, 84, 85, 0.1) !important;
  color: #ea5455 !important;
  border: 1px solid rgba(234, 84, 85, 0.3) !important;
}
.dt-buttons .btn-modern-pdf:hover {
  background: #ea5455 !important;
  color: #ffffff !important;
  transform: translateY(-1px);
}

/* Print */
.dt-buttons .btn-modern-print {
  background: rgba(0, 58, 112, 0.08) !important;
  color: #003a70 !important;
  border: 1px solid rgba(0, 58, 112, 0.25) !important;
}
.dt-buttons .btn-modern-print:hover {
  background: #003a70 !important;
  color: #ffffff !important;
  transform: translateY(-1px);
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
  gap: 0.25rem !important;
}

.dataTables_wrapper .dataTables_paginate .pagination .page-item .page-link {
  border-radius: 8px !important;
  border: 1px solid #e2e8f0 !important;
  background-color: #ffffff !important;
  color: #475569 !important;
  font-weight: 600 !important;
  font-size: 0.86rem !important;
  padding: 0.35rem 0.75rem !important;
  transition: all 0.2s ease !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  min-width: 36px !important;
  height: 36px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02) !important;
}

.dataTables_wrapper
  .dataTables_paginate
  .pagination
  .page-item:hover:not(.active):not(.disabled)
  .page-link {
  background-color: #f1f5f9 !important;
  color: #003a70 !important;
  border-color: #cbd5e1 !important;
}

.dataTables_wrapper
  .dataTables_paginate
  .pagination
  .page-item.active
  .page-link {
  background: #003a70 !important;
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
  border-color: #f1f5f9 !important;
  cursor: not-allowed !important;
}

/* Table Responsive wrapper scrollbar styling */
.dataTables_wrapper .table-responsive::-webkit-scrollbar {
  height: 6px;
}
.dataTables_wrapper .table-responsive::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}
.dataTables_wrapper .table-responsive::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}
.dataTables_wrapper .table-responsive::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
