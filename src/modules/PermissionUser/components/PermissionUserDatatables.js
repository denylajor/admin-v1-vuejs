import { CustomButton } from "../../../components/Button/CustomButton";

export const PermissionUserDatatables = () => {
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
        return `
        <div class="table-actions-group">
            ${CustomButton({
              id: row.id_jabatan,
              color: "primary",
              icon: "bx bx-cog",
              title: "Atur Permission User",
              flag: `${row.nama_jabatan}`,
            })}
        </div>
        `;
      },
    },
  ];
};
