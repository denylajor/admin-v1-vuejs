import { ActionButton } from "../../../components/Button/ActionButton";

export const MasterJabatanDatatable = (permissions) => {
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
        const perm = permissions?.value ?? permissions ?? {};
        const buttons = [
          perm.canUpdate
            ? ActionButton({
                id: row.id_jabatan,
                icon: "bx bx-edit-alt",
                className: "edit",
                title: "Edit Data Jabatan",
              })
            : "",
          perm.canDelete
            ? ActionButton({
                id: row.id_jabatan,
                icon: "bx bx-trash",
                className: "delete",
                title: "Hapus Data Jabatan",
              })
            : "",
        ].join("");

        return `<div class="table-actions-group">${buttons}</div>`;
      },
    },
  ];
};
