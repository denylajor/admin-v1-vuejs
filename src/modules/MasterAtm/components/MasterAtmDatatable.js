import { ActionButton } from "../../../components/Button/ActionButton";

export const MasterAtmDatatable = (permissions) => {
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
      data: "nama",
      title: "Nama Master Atm",
      defaultContent: "-",
    },

    {
      data: null,
      title: "Action",
      orderable: false,
      searchable: false,
      className: "text-center",
      render(data, type, row) {
        const perm = permissions?.value ?? permissions ?? {};
        const rowId = row.id_atm ?? row.id;

        const buttons = [
          perm.canView
            ? ActionButton({
                id: rowId,
                icon: "bx bx-show",
                className: "view",
                title: "Lihat Detail Master Atm",
              })
            : "",
          perm.canUpdate
            ? ActionButton({
                id: rowId,
                icon: "bx bx-edit-alt",
                className: "edit",
                title: "Edit Data Master Atm",
              })
            : "",
          perm.canDelete
            ? ActionButton({
                id: rowId,
                icon: "bx bx-trash",
                className: "delete",
                title: "Hapus Data Master Atm",
              })
            : "",
          perm.canApprove
            ? ActionButton({
                id: rowId,
                icon: "bx bx-check-circle",
                className: "approve",
                title: "Approve Master Atm",
              })
            : "",
        ].join("");

        return `<div class="table-actions-group">${buttons}</div>`;
      },
    },
  ];
};
