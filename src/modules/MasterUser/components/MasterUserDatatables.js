import { render } from "vue";

export const MasterUserDatatable = () => {
  return [
    {
      data: null,
      title: "No",
      className: "text-center",
      render(data, type, row, meta) {
        return meta.row + 1;
      },
    },
    {
      data: "pn",
      title: "Personal Number",
    },
    {
      data: "nama_lengkap",
      title: "Nama Lengkap",
    },
    {
      data: "nama_divisi",
      title: "Nama Divisi",
    },
    {
      data: "nama_bagian",
      title: "Nama bagian",
    },
    {
      data: "nama_jabatan",
      title: "Nama Jabatan",
    },
    {
      data: "nama_unitkerja",
      title: "Nama Unit Kerja",
    },
    {
      data: "group_unitkerja",
      title: "Group Unit Kerja",
    },
    {
      data: "is_active",
      title: "Is Active?",

      render(data) {
        return Number(data) === 1
          ? '<span class="badge rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1" style="background: rgba(40, 199, 111, 0.12); color: #28c76f; border: 1px solid rgba(40, 199, 111, 0.25);"><i class="bx bx-check-circle fs-6"></i> Aktif</span>'
          : '<span class="badge rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1" style="background: rgba(234, 84, 85, 0.12); color: #ea5455; border: 1px solid rgba(234, 84, 85, 0.25);"><i class="bx bx-x-circle fs-6"></i> Tidak Aktif</span>';
      },
    },
    {
      data: null,
      title: "Action",
      orderable: false,
      searchable: false,
      className: "text-center",
      render(data, type, row) {
        return `
          <div class="table-actions-group">
            <button
              type="button"
              class="btn table-action-btn action-btn-edit btn-edit"
              data-id="${row.id_user}"
              title="Edit Data User"
              aria-label="Edit User">
              <span class="action-shimmer"></span>
              <i class="bx bx-edit-alt"></i>
            </button>

            <button
              type="button"
              class="btn table-action-btn action-btn-delete btn-delete"
              data-id="${row.id_user}"
              title="Hapus Data User"
              aria-label="Hapus User">
              <span class="action-shimmer"></span>
              <i class="bx bx-trash"></i>
            </button>
          </div>
        `;
      },
    },
  ];
};
