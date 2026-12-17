import { CustomButton } from "../../../components/Button/CustomButton";

export const PermissionUserDatatables = (permissions) => {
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
      data: "[nama_divisi,nama_bagian]",
      title: "Group",
      render(data, type, row) {
        return `
            ${row.nama_divisi} | ${row.nama_bagian}
        `;
      },
    },

    {
      data: "nama_jabatan",
      title: "Jabatan",
    },
    {
      data: null,
      title: "Action",
      orderable: false,
      searchable: false,
      className: "text-center",
      render(data, type, row) {
        const perm = permissions?.value ?? permissions ?? {};
        const button = perm.canUpdate
          ? CustomButton({
              id: row.id_jabatan,
              color: "primary",
              icon: "bx bx-cog",
              title: "Atur Permission User",
              flag: `${row.nama_jabatan}`,
            })
          : "";

        return `<div class="table-actions-group">${button}</div>`;
      },
    },
  ];
};
