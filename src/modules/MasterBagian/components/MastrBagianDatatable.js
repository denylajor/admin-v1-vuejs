import { ActionButton } from "../../../components/Button/ActionButton";

export const MasterBagianDatatable = () => {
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
      data: "nama_bagian",
      title: "Nama Bagian",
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
            ${ActionButton({ id: row.id_bagian, icon: "bx bx-edit-alt", className: "edit", title: "Edit Data Bagian" })}
            ${ActionButton({ id: row.id_bagian, icon: "bx bx-trash", className: "delete", title: "Hapus Data Bagian" })}
          </div>
        `;
      },
    },
  ];
};
