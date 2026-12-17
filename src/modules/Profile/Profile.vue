<script setup>
import { ref, computed, onMounted } from "vue";
import { useToast } from "vue-toastification";
import ModernLoading from "../../components/Loading/ModernLoading.vue";
import { useSessionUser } from "../../composables/useSessionUser.js";
import { MasterUserService } from "../../service/MasterUser/MasterUserService.js";

const toast = useToast();
const user = useSessionUser();

const loading = ref(false);
const savingPassword = ref(false);
const userDetail = ref(null);

const newPassword = ref("");
const confirmPassword = ref("");
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);

const profile = computed(() => ({
  id_user: userDetail.value?.id_user ?? user.value?.id_user ?? "-",
  username: userDetail.value?.username ?? user.value?.username ?? "-",
  nama_lengkap:
    userDetail.value?.nama_lengkap ?? user.value?.nama_lengkap ?? "-",
  pn: userDetail.value?.pn ?? user.value?.pn ?? "-",
  email: userDetail.value?.email ?? user.value?.email ?? "-",
  no_telp: userDetail.value?.no_telp ?? user.value?.no_telp ?? "-",
  jenis_kelamin:
    userDetail.value?.jenis_kelamin ?? user.value?.jenis_kelamin ?? "-",
  alamat: userDetail.value?.alamat ?? user.value?.alamat ?? "-",
  id_jabatan: userDetail.value?.id_jabatan ?? user.value?.id_jabatan ?? null,
  nama_jabatan:
    userDetail.value?.nama_jabatan ?? user.value?.nama_jabatan ?? "-",
  nama_divisi: userDetail.value?.nama_divisi ?? user.value?.nama_divisi ?? "-",
  nama_bagian: userDetail.value?.nama_bagian ?? user.value?.nama_bagian ?? "-",
  id_unitkerja:
    userDetail.value?.id_unitkerja ?? user.value?.id_unitkerja ?? 0,
  nama_unitkerja:
    userDetail.value?.nama_unitkerja ?? user.value?.nama_unitkerja ?? "-",
}));

const genderLabel = computed(() => {
  if (profile.value.jenis_kelamin === "L") return "Laki - Laki";
  if (profile.value.jenis_kelamin === "P") return "Perempuan";
  return "-";
});

const passwordMismatch = computed(
  () =>
    confirmPassword.value.length > 0 &&
    newPassword.value !== confirmPassword.value,
);

const loadUserProfile = async () => {
  const idUser = user.value?.id_user;
  if (!idUser) return;

  loading.value = true;
  try {
    const response = await MasterUserService.getEditData(idUser);
    userDetail.value = response?.data ?? response ?? null;
  } catch (err) {
    toast.error("Gagal memuat detail profil user");
  } finally {
    loading.value = false;
  }
};

const handleChangePassword = async () => {
  const idUser = profile.value.id_user;
  if (!idUser || idUser === "-") {
    toast.error("Data user tidak ditemukan");
    return;
  }

  if (newPassword.value.length < 6) {
    toast.warning("Password baru minimal 6 karakter");
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    toast.warning("Konfirmasi password tidak cocok");
    return;
  }

  savingPassword.value = true;
  try {
    const data = {
      idJabatan: profile.value.id_jabatan,
      username: profile.value.username,
      password: newPassword.value,
      namaLengkap: profile.value.nama_lengkap,
      pn: profile.value.pn === "-" ? "" : profile.value.pn,
      noTelp: profile.value.no_telp === "-" ? "" : profile.value.no_telp,
      email: profile.value.email === "-" ? "" : profile.value.email,
      idUnitKerja: profile.value.id_unitkerja ?? 0,
      jenisKelamin:
        profile.value.jenis_kelamin === "-" ? "L" : profile.value.jenis_kelamin,
      alamat: profile.value.alamat === "-" ? "" : profile.value.alamat,
      updatedBy: profile.value.nama_lengkap,
    };

    const response = await MasterUserService.submitAddorEdit(idUser, data);
    toast.success(response?.responseMessage || "Password berhasil diperbarui");
    newPassword.value = "";
    confirmPassword.value = "";
    showNewPassword.value = false;
    showConfirmPassword.value = false;
  } catch (err) {
    toast.error("Gagal mengubah password");
  } finally {
    savingPassword.value = false;
  }
};

onMounted(() => {
  loadUserProfile();
});
</script>

<template>
  <ModernLoading
    v-if="loading"
    variant="table-skeleton"
    text="Loading Profile..."
    subtext="Mohon tunggu sebentar, data profil sedang dipersiapkan"
    icon="bx bx-user"
  />

  <div v-else class="row g-4 mb-4">
    <!-- Identitas User -->
    <div class="col-12 col-lg-7">
      <div
        class="card border-0 shadow-sm rounded-4 overflow-hidden h-100"
        style="background: #ffffff"
      >
        <div
          class="card-header bg-white border-bottom p-4 d-flex align-items-center justify-content-between"
        >
          <div class="d-flex align-items-center gap-2">
            <span
              class="badge bg-label-primary p-2 rounded-circle d-flex align-items-center justify-content-center"
              style="width: 38px; height: 38px"
            >
              <i class="bx bx-user fs-4 text-primary"></i>
            </span>
            <div>
              <h5 class="mb-0 fw-bold text-dark">Profil Pengguna</h5>
              <small class="text-muted">Identitas akun yang sedang aktif</small>
            </div>
          </div>
          <span class="badge bg-label-success rounded-pill px-3 py-1">
            <i class="bx bxs-circle me-1" style="font-size: 0.55rem"></i>Aktif
          </span>
        </div>

        <div class="card-body p-4">
          <div
            class="d-flex align-items-center gap-3 pb-4 mb-4 border-bottom"
          >
            <img
              src="/assets/img/avatars/1.png"
              alt="Profile Avatar"
              class="rounded-circle border border-2 border-primary shadow-sm flex-shrink-0"
              style="width: 68px; height: 68px; object-fit: cover"
            />
            <div class="overflow-hidden">
              <h5 class="mb-1 fw-bold text-dark text-truncate">
                {{ profile.nama_lengkap }}
              </h5>
              <div class="d-flex flex-wrap align-items-center gap-2">
                <span class="badge bg-label-primary">
                  <i class="bx bx-id-card me-1"></i>{{ profile.nama_jabatan }}
                </span>
                <span class="badge bg-light text-dark border">
                  <i class="bx bx-building me-1"></i
                  >{{ profile.nama_unitkerja }}
                </span>
              </div>
            </div>
          </div>

          <div class="row g-3">
            <div class="col-12 col-sm-6">
              <small class="text-muted d-block">Username</small>
              <span class="fw-semibold text-dark">{{ profile.username }}</span>
            </div>
            <div class="col-12 col-sm-6">
              <small class="text-muted d-block">PN (Personal Number)</small>
              <span class="fw-semibold text-dark">{{ profile.pn || "-" }}</span>
            </div>
            <div class="col-12 col-sm-6">
              <small class="text-muted d-block">Divisi / Bagian</small>
              <span class="fw-semibold text-dark">
                {{ profile.nama_divisi }} / {{ profile.nama_bagian }}
              </span>
            </div>
            <div class="col-12 col-sm-6">
              <small class="text-muted d-block">Jenis Kelamin</small>
              <span class="fw-semibold text-dark">{{ genderLabel }}</span>
            </div>
            <div class="col-12 col-sm-6">
              <small class="text-muted d-block">Email</small>
              <span class="fw-semibold text-dark">
                {{ profile.email || "-" }}
              </span>
            </div>
            <div class="col-12 col-sm-6">
              <small class="text-muted d-block">No. Telepon</small>
              <span class="fw-semibold text-dark">
                {{ profile.no_telp || "-" }}
              </span>
            </div>
            <div class="col-12">
              <small class="text-muted d-block">Alamat</small>
              <span class="fw-semibold text-dark">
                {{ profile.alamat || "-" }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Form Ubah Password -->
    <div class="col-12 col-lg-5">
      <div
        class="card border-0 shadow-sm rounded-4 overflow-hidden h-100"
        style="background: #ffffff"
      >
        <div
          class="card-header bg-white border-bottom p-4 d-flex align-items-center gap-2"
        >
          <span
            class="badge bg-label-warning p-2 rounded-circle d-flex align-items-center justify-content-center"
            style="width: 38px; height: 38px"
          >
            <i class="bx bx-lock-alt fs-4 text-warning"></i>
          </span>
          <div>
            <h5 class="mb-0 fw-bold text-dark">Ubah Password</h5>
            <small class="text-muted">Perbarui kata sandi akun Anda</small>
          </div>
        </div>

        <div class="card-body p-4">
          <form @submit.prevent="handleChangePassword">
            <div class="mb-3">
              <label for="newPassword" class="form-label fw-semibold">
                Password Baru
              </label>
              <div class="input-group">
                <input
                  id="newPassword"
                  v-model="newPassword"
                  :type="showNewPassword ? 'text' : 'password'"
                  class="form-control"
                  placeholder="Minimal 6 karakter"
                  autocomplete="new-password"
                  minlength="6"
                  required
                />
                <button
                  type="button"
                  class="btn btn-outline-secondary"
                  @click="showNewPassword = !showNewPassword"
                  tabindex="-1"
                >
                  <i
                    class="bx"
                    :class="showNewPassword ? 'bx-show' : 'bx-hide'"
                  ></i>
                </button>
              </div>
            </div>

            <div class="mb-3">
              <label for="confirmPassword" class="form-label fw-semibold">
                Konfirmasi Password Baru
              </label>
              <div class="input-group">
                <input
                  id="confirmPassword"
                  v-model="confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  class="form-control"
                  :class="{ 'is-invalid': passwordMismatch }"
                  placeholder="Ulangi password baru"
                  autocomplete="new-password"
                  required
                />
                <button
                  type="button"
                  class="btn btn-outline-secondary"
                  @click="showConfirmPassword = !showConfirmPassword"
                  tabindex="-1"
                >
                  <i
                    class="bx"
                    :class="showConfirmPassword ? 'bx-show' : 'bx-hide'"
                  ></i>
                </button>
              </div>
              <small v-if="passwordMismatch" class="text-danger d-block mt-1">
                Konfirmasi password tidak cocok.
              </small>
            </div>

            <button
              type="submit"
              class="btn btn-primary w-100 mt-2 d-flex align-items-center justify-content-center gap-2"
              :disabled="savingPassword || passwordMismatch"
            >
              <span
                v-if="savingPassword"
                class="spinner-border spinner-border-sm"
                role="status"
                aria-hidden="true"
              ></span>
              <i v-else class="bx bx-save fs-5"></i>
              <span>
                {{ savingPassword ? "Menyimpan..." : "Simpan Password Baru" }}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
