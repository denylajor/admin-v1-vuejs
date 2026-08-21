import { ActionButton } from "../../../components/Button/ActionButton";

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
        return `
          <div class="table-actions-group">
            ${ActionButton({ id: row.id_unitkerja, icon: "bx bx-edit-alt", className: "edit", title: "Edit Data UniKerja" })}
            ${ActionButton({ id: row.id_unitkerja, icon: "bx bx-trash", className: "delete", title: "Hapus Data UniKerja" })}
          </div>
        `;
      },
    },
  ];
};
