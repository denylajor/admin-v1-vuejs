import { ActionButton } from "../../../components/Button/ActionButton";

export const MasterJabatanDatatable = () => {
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
      data: "nama_jabatan",
      title: "Nama Jabatan",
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
            ${ActionButton({ id: row.id_jabatan, icon: "bx bx-edit-alt", className: "edit", title: "Edit Data Jabatan" })}
            ${ActionButton({ id: row.id_jabatan, icon: "bx bx-trash", className: "delete", title: "Hapus Data Jabatan" })}
          </div>
        `;
      },
    },
  ];
};
