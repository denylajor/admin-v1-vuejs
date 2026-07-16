export const MasterMenuDatatable = () => {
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
      data: "nama_menu",
      title: "Nama Menu",
    },

    {
      data: "url_menu",
      title: "URL Menu",
    },

    {
      data: "sort_order",
      title: "Sort Order",
      className: "text-center",
    },

    {
      data: "parent_menu",
      title: "Parent Menu",
      defaultContent: "-",
      render(data) {
        return data ?? "-";
      },
    },

    {
      data: "show_menu",
      title: "Show Menu",
      className: "text-center",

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
          <div class="d-flex justify-content-center align-items-center gap-2">
            <button
              class="btn btn-sm btn-edit d-inline-flex align-items-center justify-content-center"
              style="width: 34px; height: 34px; border-radius: 8px; background: rgba(255, 158, 27, 0.15); color: #e68a00; border: 1px solid rgba(255, 158, 27, 0.35); transition: all 0.2s;"
              data-id="${row.id_menu}"
              title="Edit Menu">
              <i class="bx bx-edit fs-5"></i>
            </button>

            <button
              class="btn btn-sm btn-delete d-inline-flex align-items-center justify-content-center"
              style="width: 34px; height: 34px; border-radius: 8px; background: rgba(234, 84, 85, 0.12); color: #ea5455; border: 1px solid rgba(234, 84, 85, 0.3); transition: all 0.2s;"
              data-id="${row.id_menu}"
              title="Hapus Menu">
              <i class="bx bx-trash fs-5"></i>
            </button>
          </div>
        `;
      },
    },
  ];
};
