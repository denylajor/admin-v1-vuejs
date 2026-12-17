<script setup>
import { useRoute } from "vue-router";
import { useToast } from "vue-toastification";
import { ref, onMounted } from "vue";
import { useSessionUser } from "../../../composables/useSessionUser.js";
import { useMenuPermission } from "../../../composables/usePermission.js";
import ModernLoading from "../../../components/Loading/ModernLoading.vue";
import { PermissionUserService } from "../../../service/PermissionUser/PermissionUserService.js";
const user = useSessionUser();
const permissions = useMenuPermission("/admin-v1/PermissionUser");
const route = useRoute();
const toast = useToast();
const loading = ref(false);
const idJabatan = route.params.id;
const jabatan = route.params.flag;
const dataPermissionMenu = ref([]);

const checkAllView = ref(false);
const checkAllInsert = ref(false);
const checkAllUpdate = ref(false);
const checkAllApprove = ref(false);
const checkAllDelete = ref(false);

const toggleAll = (field, value) => {
  dataPermissionMenu.value.forEach((parentMenu) => {
    if (Object.prototype.hasOwnProperty.call(parentMenu, field)) {
      parentMenu[field] = value ? 1 : 0;
    }
    parentMenu.children.forEach((childMenu) => {
      childMenu[field] = value ? 1 : 0;
    });
  });
};

const loadData = async () => {
  loading.value = true;
  try {
    const response =
      await PermissionUserService.PermissionUserSetting(idJabatan);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    dataPermissionMenu.value = response.data;
  } catch {
    toast.error("Data gagal diambil");
  } finally {
    loading.value = false;
  }
};

const submitForm = async () => {
  try {
    loading.value = true;
    const dataUpdate = [];
    dataPermissionMenu.value.forEach((parent) => {
      dataUpdate.push({
        id_menu: parent.id_menu,
        perm_view: parent.perm_view,
        perm_insert: parent.perm_insert,
        perm_update: parent.perm_update,
        perm_approv: parent.perm_approv,
        perm_delete: parent.perm_delete,
      });
      if (parent.children) {
        parent.children.forEach((child) => {
          dataUpdate.push({
            id_menu: child.id_menu,
            perm_view: child.perm_view,
            perm_insert: child.perm_insert,
            perm_update: child.perm_update,
            perm_approv: child.perm_approv,
            perm_delete: child.perm_delete,
          });
        });
      }
    });

    const payload = {
      user: user.value.nama_lengkap,
      date: new Date().toISOString().slice(0, 19).replace("T", " "),
      data: dataUpdate,
    };

    await PermissionUserService.updatePermissionUser(idJabatan, payload);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Data berhasil diupdate");
  } catch (err) {
    toast.error("Data gagal diupdate");
  } finally {
    loading.value = false;
    refreshData();
  }
};

const refreshData = () => {
  loadData();
};

onMounted(() => {
  loadData();
});
</script>

<template>
  <ModernLoading
    v-if="loading"
    variant="spinner"
    text="Loading Setting Permission User..."
    subtext="Mohon tunggu sebentar, data menu sedang dipersiapkan dari server"
    icon="bx bx-cog"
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
          <i class="bx bx-cog fs-4 text-primary"></i>
        </span>
        <div>
          <h5 class="mb-0 fw-bold text-dark">
            Setting Permission User | {{ jabatan }}
          </h5>
        </div>
      </div>
    </div>
    <div class="card-body p-4">
      <div class="table-responsive text-nowrap border rounded-3">
        <form id="" ref="" @submit.prevent="submitForm">
          <table class="table table-bordered mb-0">
            <thead>
              <tr>
                <th
                  rowspan="2"
                  style="
                    width: 5%;
                    text-align: center;
                    vertical-align: middle;
                    background-color: #003a70;
                    color: #ffff;
                    font-weight: bold;
                  "
                >
                  No
                </th>
                <th
                  rowspan="2"
                  style="
                    text-align: center;
                    vertical-align: middle;
                    background-color: #003a70;
                    color: #ffff;
                    font-weight: bold;
                  "
                >
                  Daftar Menu
                </th>
                <th
                  style="
                    width: 10%;
                    text-align: center;
                    background-color: #003a70;
                    color: #ffff;
                    font-weight: bold;
                  "
                >
                  View
                </th>
                <th
                  style="
                    width: 10%;
                    text-align: center;
                    background-color: #003a70;
                    color: #ffff;
                    font-weight: bold;
                  "
                >
                  Insert
                </th>
                <th
                  style="
                    width: 10%;
                    text-align: center;
                    background-color: #003a70;
                    color: #ffff;
                    font-weight: bold;
                  "
                >
                  Update
                </th>
                <th
                  style="
                    width: 10%;
                    text-align: center;
                    background-color: #003a70;
                    color: #ffff;
                    font-weight: bold;
                  "
                >
                  Approve
                </th>
                <th
                  style="
                    width: 10%;
                    text-align: center;
                    background-color: #003a70;
                    color: #ffff;
                    font-weight: bold;
                  "
                >
                  Delete
                </th>
              </tr>
              <tr>
                <th style="text-align: center">
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="checkAllView"
                      id="checkAllView"
                      v-model="checkAllView"
                      @change="toggleAll('perm_view', $event.target.checked)"
                    />
                  </div>
                </th>
                <th style="text-align: center">
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="checkAllInsert"
                      id="checkAllInsert"
                      v-model="checkAllInsert"
                      @change="toggleAll('perm_insert', $event.target.checked)"
                    />
                  </div>
                </th>
                <th style="text-align: center">
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="checkAllUpdate"
                      id="checkAllUpdate"
                      v-model="checkAllUpdate"
                      @change="toggleAll('perm_update', $event.target.checked)"
                    />
                  </div>
                </th>
                <th style="text-align: center">
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="checkAllApprove"
                      id="checkAllApprove"
                      v-model="checkAllApprove"
                      @change="toggleAll('perm_approv', $event.target.checked)"
                    />
                  </div>
                </th>
                <th style="text-align: center">
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      name="checkAllDelete"
                      id="checkAllDelete"
                      v-model="checkAllDelete"
                      @change="toggleAll('perm_delete', $event.target.checked)"
                    />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody
              v-for="(parentMenu, index) in dataPermissionMenu"
              :key="parentMenu.id_menu"
            >
              <tr style="background-color: #f0f7fa; font-weight: bold">
                <td
                  :rowspan="parentMenu.children.length + 1"
                  style="text-align: center"
                >
                  {{ index + 1 }}
                </td>
                <td style="background-color: #f0f7fa; font-weight: bold">
                  {{ parentMenu.nama_menu }}
                </td>
                <td>
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :id="'view-' + parentMenu.id_menu"
                      :checked="parentMenu.perm_view == 1"
                      @change="
                        parentMenu.perm_view = $event.target.checked ? 1 : 0
                      "
                    />
                  </div>
                </td>
              </tr>
              <tr
                v-for="childMenu in parentMenu.children"
                :key="childMenu.id_menu"
              >
                <td style="font-weight: bold">
                  <i class="bx bx-radio-circle-marked fs-4 text-primary"></i>
                  {{ childMenu.nama_menu }}
                </td>

                <td>
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :id="'view-' + childMenu.id_menu"
                      :checked="childMenu.perm_view == 1"
                      @change="
                        childMenu.perm_view = $event.target.checked ? 1 : 0
                      "
                    />
                  </div>
                </td>
                <td>
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :id="'insert-' + childMenu.id_menu"
                      :checked="childMenu.perm_insert == 1"
                      @change="
                        childMenu.perm_insert = $event.target.checked ? 1 : 0
                      "
                    />
                  </div>
                </td>
                <td>
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :id="'update-' + childMenu.id_menu"
                      :checked="childMenu.perm_update == 1"
                      @change="
                        childMenu.perm_update = $event.target.checked ? 1 : 0
                      "
                    />
                  </div>
                </td>
                <td>
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :id="'approve-' + childMenu.id_menu"
                      :checked="childMenu.perm_approv == 1"
                      @change="
                        childMenu.perm_approv = $event.target.checked ? 1 : 0
                      "
                    />
                  </div>
                </td>
                <td>
                  <div
                    class="form-check"
                    style="display: flex; justify-content: center"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :id="'delete-' + childMenu.id_menu"
                      :checked="childMenu.perm_delete == 1"
                      @change="
                        childMenu.perm_delete = $event.target.checked ? 1 : 0
                      "
                    />
                  </div>
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td></td>
                <td>
                  <button
                    v-if="permissions.canUpdate"
                    class="btn btn-primary"
                  >
                    Simpan
                  </button>
                  &nbsp;&nbsp;
                  <button @click="$router.go(-1)" class="btn btn-warning">
                    <b>Kembali</b>
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>
        </form>
      </div>
    </div>
  </div>
</template>
