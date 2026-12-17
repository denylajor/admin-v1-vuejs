import { ActionButton } from "../../../components/Button/ActionButton";

export const MasterDivisiDatatable = (permissions) => {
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
        const perm = permissions?.value ?? permissions ?? {};
        const buttons = [
          perm.canUpdate
            ? ActionButton({
                id: row.id_divisi,
                icon: "bx bx-edit-alt",
                className: "edit",
                title: "Edit Data Divisi",
              })
            : "",
          perm.canDelete
            ? ActionButton({
                id: row.id_divisi,
                icon: "bx bx-trash",
                className: "delete",
                title: "Hapus Data Divisi",
              })
            : "",
        ].join("");

        return `<div class="table-actions-group">${buttons}</div>`;
      },
    },
  ];
};
