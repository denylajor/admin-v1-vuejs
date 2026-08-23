import { ActionButton } from "../../../components/Button/ActionButton";

export const MasterDivisiDatatable = () => {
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
      data: "nama_divisi",
      title: "Nama Divisi",
    },

    {
      data: "kode_divisi",
      title: "Kode Divisi",
    },

    {
      data: null,
      title: "Action",
      orderable: false,
      searchable: false,
      className: "text-center",

      render(data, type, row) {
        // ${ActionButton({ id: row.id_menu, icon: "bx bx-show", className: "view", title: "Lihat Detail Menu" })}
        // ${ActionButton({ id: row.id_menu, icon: "bx bx-check-circle", className: "approve", title: "Approve" })}
        return `
          <div class="table-actions-group">
            ${ActionButton({ id: row.id_divisi, icon: "bx bx-edit-alt", className: "edit", title: "Edit Data Divisi" })}
            ${ActionButton({ id: row.id_divisi, icon: "bx bx-trash", className: "delete", title: "Hapus Data Divisi" })}
          </div>
        `;
      },
    },
  ];
};
