export const MasterUnitKerjaDatatable = () => {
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
      data: "nama_unitkerja",
      title: "Nama Unit Kerja",
      className: "text-left",
    },

    {
      data: "group_unitkerja",
      title: "Group Unit Kerja",
      className: "text-left",
    },

    {
      data: "kode_unitkerja",
      title: "Kode Unit Kerja",
      className: "text-left",
    },

    {
      data: null,
      title: "Action",
      orderable: false,
      searchable: false,
      className: "text-center",

      render(data, type, row) {
        // <button
        //       type="button"
        //       class="btn table-action-btn action-btn-view btn-view"
        //       data-id="${row.id_menu}"
        //       title="Lihat Detail Menu"
        //       aria-label="Detail Menu">
        //       <span class="action-shimmer"></span>
        //       <i class="bx bx-show"></i>
        //     </button>

        //     <button
        //       type="button"
        //       class="btn table-action-btn action-btn-approve btn-approve"
        //       data-id="${row.id_menu}"
        //       title="Setujui Menu"
        //       aria-label="Setujui Menu">
        //       <span class="action-shimmer"></span>
        //       <i class="bx bx-check-circle"></i>
        //     </button>
        return `
          <div class="table-actions-group">
            <button
              type="button"
              class="btn table-action-btn action-btn-edit btn-edit"
              data-id="${row.id_unitkerja}"
              title="Edit Data Menu"
              aria-label="Edit Menu">
              <span class="action-shimmer"></span>
              <i class="bx bx-edit-alt"></i>
            </button>

            <button
              type="button"
              class="btn table-action-btn action-btn-delete btn-delete"
              data-id="${row.id_unitkerja}"
              title="Hapus Data Menu"
              aria-label="Hapus Menu">
              <span class="action-shimmer"></span>
              <i class="bx bx-trash"></i>
            </button>
          </div>
        `;
      },
    },
  ];
};
