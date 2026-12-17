import { ActionButton } from "../../../components/Button/ActionButton";

export const MasterUnitKerjaDatatable = (permissions) => {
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
      data: "nama_groupuker",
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
        const perm = permissions?.value ?? permissions ?? {};
        const buttons = [
          perm.canUpdate
            ? ActionButton({
                id: row.id_unitkerja,
                icon: "bx bx-edit-alt",
                className: "edit",
                title: "Edit Data UniKerja",
              })
            : "",
          perm.canDelete
            ? ActionButton({
                id: row.id_unitkerja,
                icon: "bx bx-trash",
                className: "delete",
                title: "Hapus Data UniKerja",
              })
            : "",
        ].join("");

        return `<div class="table-actions-group">${buttons}</div>`;
      },
    },
  ];
};
