import { render } from "vue";
import { ActionButton } from "../../../components/Button/ActionButton";

export const GroupUkerDatatable = (permissions) => {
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
      data: "nama_groupuker",
      title: "Nama Group Uker",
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
                id: row.id_groupuker,
                icon: "bx bx-edit-alt",
                className: "edit",
                title: "Edit Data Group Uker",
              })
            : "",
          perm.canDelete
            ? ActionButton({
                id: row.id_groupuker,
                icon: "bx bx-trash",
                className: "delete",
                title: "Hapus Data Group Uker",
              })
            : "",
        ].join("");

        return `<div class="table-actions-group">${buttons}</div>`;
      },
    },
  ];
};
