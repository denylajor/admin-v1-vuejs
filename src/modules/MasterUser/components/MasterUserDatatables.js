import { render } from "vue";
import { ActionButton } from "../../../components/Button/ActionButton";
import { CustomButton } from "../../../components/Button/CustomButton";

export const MasterUserDatatable = (permissions) => {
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
      data: "pn",
      title: "Personal Number",
    },
    {
      data: "username",
      title: "Username",
    },
    {
      data: "nama_lengkap",
      title: "Nama Lengkap",
    },
    {
      data: "nama_divisi",
      title: "Nama Divisi",
    },
    {
      data: "nama_bagian",
      title: "Nama bagian",
    },
    {
      data: "nama_jabatan",
      title: "Nama Jabatan",
    },
    {
      data: "nama_unitkerja",
      title: "Nama Unit Kerja",
    },
    {
      data: "nama_groupuker",
      title: "Group Unit Kerja",
    },
    {
      data: "is_active",
      title: "Is Active?",

      render(data) {
        return Number(data) === 1
          ? '<span class="badge rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1" style="background: rgba(40, 199, 111, 0.12); color: #28c76f; border: 1px solid rgba(40, 199, 111, 0.25);"><i class="bx bx-check-circle fs-6"></i> Aktif</span>'
          : '<span class="badge rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1" style="background: rgba(234, 84, 85, 0.12); color: #ea5455; border: 1px solid rgba(234, 84, 85, 0.25);"><i class="bx bx-x-circle fs-6"></i> Tidak Aktif</span>';
      },
    },
    {
      data: null,
      title: "Action",
      orderable: false,
      searchable: false,
      className: "text-center",
      render(data, type, row) {
        const perm = permissions?.value ?? permissions ?? {};
        const isActiveButton =
          row.is_active == 1
            ? CustomButton({
                id: row.id_user,
                color: "danger",
                icon: "bx bxs-user-x",
                title: "Nonaktifkan User",
                flag: row.is_active,
              })
            : CustomButton({
                id: row.id_user,
                color: "success",
                icon: "bx bxs-user-check",
                title: "Aktifkan User",
                flag: row.is_active,
              });

        const buttons = [
          perm.canUpdate
            ? ActionButton({
                id: row.id_user,
                icon: "bx bx-edit-alt",
                className: "edit",
                title: "Edit Data User",
              })
            : "",
          perm.canUpdate ? isActiveButton : "",
          perm.canDelete
            ? ActionButton({
                id: row.id_user,
                icon: "bx bx-trash",
                className: "delete",
                title: "Hapus Data User",
              })
            : "",
        ].join("");

        return `<div class="table-actions-group">${buttons}</div>`;
      },
    },
  ];
};
