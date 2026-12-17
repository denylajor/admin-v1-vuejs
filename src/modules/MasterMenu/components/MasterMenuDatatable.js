import { ActionButton } from "../../../components/Button/ActionButton";

export const MasterMenuDatatable = (permissions) => {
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
        const perm = permissions?.value ?? permissions ?? {};
        const buttons = [
          perm.canView
            ? ActionButton({
                id: row.id_menu,
                icon: "bx bx-show",
                className: "view",
                title: "Lihat Detail Menu",
              })
            : "",
          perm.canUpdate
            ? ActionButton({
                id: row.id_menu,
                icon: "bx bx-edit-alt",
                className: "edit",
                title: "Edit Data Menu",
              })
            : "",
          perm.canDelete
            ? ActionButton({
                id: row.id_menu,
                icon: "bx bx-trash",
                className: "delete",
                title: "Hapus Data Menu",
              })
            : "",
          perm.canApprove
            ? ActionButton({
                id: row.id_menu,
                icon: "bx bx-check-circle",
                className: "approve",
                title: "Approve",
              })
            : "",
        ].join("");

        return `<div class="table-actions-group">${buttons}</div>`;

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
        // return `
        //   <div class="table-actions-group">
        //     <button
        //       type="button"
        //       class="btn table-action-btn action-btn-edit btn-edit"
        //       data-id="${row.id_menu}"
        //       title="Edit Data Menu"
        //       aria-label="Edit Menu">
        //       <span class="action-shimmer"></span>
        //       <i class="bx bx-edit-alt"></i>
        //     </button>

        //     <button
        //       type="button"
        //       class="btn table-action-btn action-btn-delete btn-delete"
        //       data-id="${row.id_menu}"
        //       title="Hapus Data Menu"
        //       aria-label="Hapus Menu">
        //       <span class="action-shimmer"></span>
        //       <i class="bx bx-trash"></i>
        //     </button>
        //   </div>
        // `;
      },
    },
  ];
};
