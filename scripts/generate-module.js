import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rootDir = process.cwd();

const toPascalCase = (str) =>
  str
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

const toTitleCase = (pascal) =>
  pascal.replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim();

const toSnakeCase = (pascal) =>
  pascal
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .toLowerCase()
    .trim();

const buildApiTemplate = (name) => `import api from "../axios";

export const getAll${name} = async () => {
  const response = await api.get("/${name}");
  return response.data;
};

export const get${name}ById = async (id) => {
  const response = await api.get(\`/${name}/\${id}\`);
  return response.data;
};

export const create${name} = async (data) => {
  const response = await api.post("/${name}", data);
  return response.data;
};

export const update${name} = async (id, data) => {
  const response = await api.patch(\`/${name}/\${id}\`, data);
  return response.data;
};

export const delete${name} = async (id) => {
  const response = await api.delete(\`/${name}/\${id}\`);
  return response.data;
};
`;

const buildServiceTemplate = (name, idField) => `import {
  getAll${name},
  get${name}ById,
  create${name},
  update${name},
  delete${name},
} from "../../api/${name}/${name}Api.js";

export const ${name}Service = {
  async loadData() {
    const response = await getAll${name}();
    return response.data || [];
  },

  async getEditData(id) {
    const response = await get${name}ById(id);
    return {
      id: response.data?.${idField} ?? id,
      nama: response.data?.nama ?? "",
    };
  },

  async submitAddorEdit(id, data) {
    if (id) {
      return await update${name}(id, data);
    }
    return await create${name}(data);
  },

  async deleteData(id) {
    return await delete${name}(id);
  },
};
`;

const buildDatatableTemplate = (name, title, idField) => `import { ActionButton } from "../../../components/Button/ActionButton";

export const ${name}Datatable = (permissions) => {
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
      title: "Nama ${title}",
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
        const rowId = row.${idField} ?? row.id;

        const buttons = [
          perm.canView
            ? ActionButton({
                id: rowId,
                icon: "bx bx-show",
                className: "view",
                title: "Lihat Detail ${title}",
              })
            : "",
          perm.canUpdate
            ? ActionButton({
                id: rowId,
                icon: "bx bx-edit-alt",
                className: "edit",
                title: "Edit Data ${title}",
              })
            : "",
          perm.canDelete
            ? ActionButton({
                id: rowId,
                icon: "bx bx-trash",
                className: "delete",
                title: "Hapus Data ${title}",
              })
            : "",
          perm.canApprove
            ? ActionButton({
                id: rowId,
                icon: "bx bx-check-circle",
                className: "approve",
                title: "Approve ${title}",
              })
            : "",
        ].join("");

        return \`<div class="table-actions-group">\${buttons}</div>\`;
      },
    },
  ];
};
`;

const buildVueTemplate = (name, title) => `<script setup>
import { ref, onMounted } from "vue";
import { useToast } from "vue-toastification";
import DataTable from "../../components/DataTable/DataTable.vue";
import DataTableToolbar from "../../components/DataTable/DataTableToolbar.vue";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import Modal from "../../components/Modal/Modal.vue";
import swal from "../../components/Swal/swal.js";
import { useSessionUser } from "../../composables/useSessionUser.js";
import {
  useMenuPermission,
  usePermissionKey,
} from "../../composables/usePermission.js";
import { ${name}Service } from "../../service/${name}/${name}Service.js";
import { ${name}Datatable } from "./components/${name}Datatable.js";

const toast = useToast();
const loading = ref(false);
const dataList = ref([]);
const formRef = ref();
const modalRef = ref();
const user = useSessionUser();
const permissions = useMenuPermission();
const permissionKey = usePermissionKey(permissions);
const columns = ${name}Datatable(permissions);

const loadData = async () => {
  loading.value = true;
  try {
    dataList.value = await ${name}Service.loadData();
  } catch (err) {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const onEdit = async (id) => {
  if (!permissions.value.canUpdate) return;
  try {
    const response = await ${name}Service.getEditData(id);
    openModal();
    formRef.value.id.value = response.id;
    formRef.value.nama.value = response.nama;
  } catch (err) {
    toast.error("Data gagal diambil");
  }
};

const onDelete = async (id) => {
  if (!permissions.value.canDelete) return;
  const result = await swal.fire({
    title: "Hapus Data Ini?",
    text: "Apakah anda yakin ingin menghapus data ini?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
  });

  if (!result.isConfirmed) return;

  try {
    loading.value = true;
    const response = await ${name}Service.deleteData(id);
    if (response) {
      toast.success("Data berhasil dihapus");
      refreshData();
    }
  } catch (err) {
    toast.error("Data gagal dihapus");
  } finally {
    loading.value = false;
  }
};

const onView = (id) => {
  if (!permissions.value.canView) return;
  toast.info(\`Menampilkan detail ID: \${id}\`);
};

const onApprove = (id) => {
  if (!permissions.value.canApprove) return;
  toast.success(\`Berhasil menyetujui ID: \${id}\`);
};

const handleSubmit = async () => {
  const formData = new FormData(formRef.value);
  const id = formData.get("id");

  if (id && !permissions.value.canUpdate) return;
  if (!id && !permissions.value.canInsert) return;

  try {
    loading.value = true;
    const data = {
      nama: formData.get("nama"),
    };

    if (id) {
      data.updatedBy = user.value?.nama_lengkap;
    } else {
      data.createdBy = user.value?.nama_lengkap;
    }

    const response = await ${name}Service.submitAddorEdit(id, data);
    toast.success(response?.responseMessage || "Data berhasil disimpan");
  } catch (err) {
    toast.error("Data gagal disimpan");
  } finally {
    closeModal();
    loading.value = false;
    refreshData();
  }
};

const openModal = () => {
  if (!permissions.value.canInsert && !permissions.value.canUpdate) return;
  modalRef.value.show();
};

const closeModal = () => {
  formRef.value.reset();
  modalRef.value.hide();
};

const refreshData = () => {
  loadData();
};

onMounted(() => {
  loadData();
});
</script>

<template>
  <Modal
    :id="'modal${name}'"
    ref="modalRef"
    title="Tambah/Edit ${title}"
    size="lg"
  >
    <form id="form${name}" ref="formRef" @submit.prevent="handleSubmit">
      <input type="text" name="id" id="id" hidden />
      <div class="mb-3">
        <label>Nama</label>
        <input
          type="text"
          class="form-control"
          name="nama"
          id="nama"
          placeholder="Masukkan Nama"
          autocomplete="off"
          required
        />
      </div>
    </form>

    <template #footer>
      <button class="btn btn-danger" @click="closeModal">Batal</button>
      <button type="submit" form="form${name}" class="btn btn-primary">
        Simpan
      </button>
    </template>
  </Modal>

  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading ${title}..."
    subtext="Mohon tunggu sebentar, data sedang dipersiapkan dari server"
    icon="bx bx-list-ul"
  />

  <div
    v-else
    class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4"
    style="background: #ffffff"
  >
    <div
      class="card-header bg-white border-bottom p-4 d-flex justify-content-between align-items-center"
    >
      <div class="d-flex align-items-center gap-2">
        <span
          class="badge bg-label-primary p-2 rounded-circle d-flex align-items-center justify-content-center"
          style="width: 38px; height: 38px"
        >
          <i class="bx bx-list-ul fs-4 text-primary"></i>
        </span>
        <div>
          <h5 class="mb-0 fw-bold text-dark">List ${title}</h5>
        </div>
      </div>
      <span
        class="badge bg-light text-dark border px-3 py-1 fw-semibold rounded-pill"
        >Total: {{ dataList.length }} Data</span
      >
    </div>

    <div class="card-body p-4">
      <DataTableToolbar
        title="Daftar ${title}"
        badgeText="Admin Portal"
        :showCreate="permissions.canInsert"
        createText="Tambah ${title}"
        @create="openModal"
        @refresh="refreshData"
      />

      <DataTable
        :key="permissionKey"
        :data="dataList"
        :columns="columns"
        title="Export Data ${title}"
        @edit="onEdit"
        @delete="onDelete"
        @view="onView"
        @approve="onApprove"
      />
    </div>
  </div>
</template>
`;

const registerRoute = (name) => {
  const routerPath = path.join(rootDir, "src/router/index.js");
  if (!fs.existsSync(routerPath)) return false;

  let content = fs.readFileSync(routerPath, "utf8");
  const importLine = `import ${name} from "../modules/${name}/${name}.vue";`;

  if (!content.includes(importLine)) {
    const routesAnchor = "const routes = [";
    if (content.includes(routesAnchor)) {
      content = content.replace(routesAnchor, `${importLine}\n\n${routesAnchor}`);
    }
  }

  if (!content.includes(`path: "${name}"`)) {
    const childrenEndAnchor = `    ],\n  },\n  {\n    path: "/:pathMatch(.*)*"`;
    const childrenEndAnchorCRLF = `    ],\r\n  },\r\n  {\r\n    path: "/:pathMatch(.*)*"`;
    const routeEntry = `      {\n        path: "${name}",\n        name: "${name}",\n        component: ${name},\n      },\n`;

    if (content.includes(childrenEndAnchor)) {
      content = content.replace(
        childrenEndAnchor,
        `${routeEntry}${childrenEndAnchor}`,
      );
    } else if (content.includes(childrenEndAnchorCRLF)) {
      content = content.replace(
        childrenEndAnchorCRLF,
        `${routeEntry.replace(/\n/g, "\r\n")}${childrenEndAnchorCRLF}`,
      );
    }
  }

  fs.writeFileSync(routerPath, content, "utf8");
  return true;
};

const writeSafeFile = (relativePath, content) => {
  const fullPath = path.join(rootDir, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
  console.log(`✔ Created: ${relativePath}`);
};

const main = async () => {
  let rawName = process.argv[2];

  if (!rawName) {
    const rl = readline.createInterface({ input, output });
    rawName = await rl.question("Masukkan nama module (contoh: MasterProduk): ");
    rl.close();
  }

  const name = toPascalCase((rawName || "").replace(/\.vue$/i, ""));
  if (!name) {
    console.error("✖ Nama module tidak valid.");
    process.exit(1);
  }

  const moduleDir = path.join(rootDir, "src/modules", name);
  if (fs.existsSync(moduleDir)) {
    console.error(`✖ Module "${name}" sudah ada di src/modules/${name}.`);
    process.exit(1);
  }

  const title = toTitleCase(name);
  const shortSnake = toSnakeCase(name.replace(/^Master/, "") || name);
  const idField = `id_${shortSnake}`;

  writeSafeFile(`src/api/${name}/${name}Api.js`, buildApiTemplate(name));
  writeSafeFile(
    `src/service/${name}/${name}Service.js`,
    buildServiceTemplate(name, idField),
  );
  writeSafeFile(
    `src/modules/${name}/components/${name}Datatable.js`,
    buildDatatableTemplate(name, title, idField),
  );
  writeSafeFile(`src/modules/${name}/${name}.vue`, buildVueTemplate(name, title));

  if (registerRoute(name)) {
    console.log(`✔ Updated: src/router/index.js (route: /admin-v1/${name})`);
  }

  console.log(`\nSelesai! Module "${name}" siap disesuaikan.`);
};

main();
