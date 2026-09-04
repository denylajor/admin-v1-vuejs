<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import { ValidationAuth } from "./components/ValidationAuth";
import { login } from "../../api/Auth/AuthApi.js";
import ButtonLoading from "../../components/Button/ButtonLoading.vue";
import { setSessionUser, setToken } from "../../composables/useSessionUser.js";

const router = useRouter();
const toast = useToast();

const form = reactive({
  username: "",
  password: "",
  remember: false,
});

const errors = reactive({
  username: "",
  password: "",
});

const errorMessage = ref("");
const showPassword = ref(false);
const isLoading = ref(false);

const handleLogin = async () => {
  const validateForm = ValidationAuth(form, errors, errorMessage);

  if (!validateForm) return;

  isLoading.value = true;
  errorMessage.value = "";

  try {
    const responseLogin = await login(form.username, form.password);
    console.log(responseLogin);

    await new Promise((resolve) => setTimeout(resolve, 500));
    setToken(responseLogin.data.token);
    setSessionUser(responseLogin.data.user);
    toast.success("Login Berhasil! Selamat datang kembali .");
    router.push("/admin-v1/Dashboard");
  } catch (err) {
    errorMessage.value =
      "Terjadi kesalahan koneksi server. Silakan coba lagi." + err;
  } finally {
    isLoading.value = false;
  }
};

const handleForgot = () => {
  toast.info("Silakan hubungi IT Support .");
};
</script>

<template>
  <div class="login-page">
    <div class="login-bg-pattern"></div>

    <!-- Main Glass Card -->
    <div class="login-card">
      <!-- Left Panel (Brand Hero) -->
      <div class="login-left">
        <div class="login-left-header">
          <div class="logo-wrapper">
            <img
              src="/assets/img/logo/logo_bgi.png"
              alt="BGI / BRI Logo"
              class="logo"
            />
          </div>

          <div class="brand-badge">
            <i class="bx bx-shield-quarter badge-icon"></i>
            <span>CRO (Cash Replenishment Outsource)</span>
          </div>

          <!-- <h1>CRO (Cash Replenishment Outsource)</h1> -->
          <p class="hero-subtitle">
            Merupakan layanan pengisian, pengambilan, dan pemantauan uang tunai
            pada mesin ATM/CRM/CDM selama 24 jam untuk memastikan ketersediaan
            uang tunai secara berkelanjutan. PT Bringin Gigantara menghadirkan
            layanan CRO yang aman, tepat waktu, dan profesional, didukung oleh
            tenaga ahli, sistem operasional terstandarisasi, serta layanan
            pemeliharaan mesin (FLM & SLM)
          </p>
        </div>

        <div class="hero-features">
          <div class="core-value-card">
            <div class="core-value-header">
              <div class="core-icon"><i class="bx bx-shield"></i></div>
              <span>Integrity</span>
            </div>
            <div class="core-value-body">
              &ldquo;Menjunjung tinggi kejujuran, etika, dan profesionalisme
              dalam setiap tindakan&rdquo;
            </div>
          </div>

          <div class="core-value-card">
            <div class="core-value-header">
              <div class="core-icon"><i class="bx bx-group"></i></div>
              <span>Collaborative</span>
            </div>
            <div class="core-value-body">
              &ldquo;Bersinergi dan berkontribusi untuk mencapai tujuan
              perusahaan&rdquo;
            </div>
          </div>

          <div class="core-value-card">
            <div class="core-value-header">
              <div class="core-icon"><i class="bx bx-line-chart"></i></div>
              <span>Accountability</span>
            </div>
            <div class="core-value-body">
              &ldquo;Bertanggung jawab terhadap tugas dengan berorientasi pada
              hasil optimal&rdquo;
            </div>
          </div>

          <div class="core-value-card">
            <div class="core-value-header">
              <div class="core-icon"><i class="bx bxs-brain"></i></div>
              <span>Growth Mindset</span>
            </div>
            <div class="core-value-body">
              &ldquo;Adaptif, inovatif, dan terus belajar untuk pertumbuhan
              perusahaan&rdquo;
            </div>
          </div>

          <div class="core-value-card core-value-span">
            <div class="core-value-header">
              <div class="core-icon"><i class="bx bxs-user-account"></i></div>
              <span>Customer Focus</span>
            </div>
            <div class="core-value-body">
              &ldquo;Memberikan layanan terbaik sesuai kebutuhan
              pelanggan&rdquo;
            </div>
          </div>
        </div>
      </div>

      <!-- Right Panel (Login Form) -->
      <div class="login-right">
        <div class="login-header">
          <div class="title-wrapper">
            <div class="accent-pill"></div>
            <h2>Login CRO</h2>
          </div>
          <p class="subtitle">
            Silakan masukkan NIP / Username dan kata sandi Anda
          </p>
        </div>

        <!-- Top Warning Banner when login error occurs -->
        <div v-if="errorMessage" class="form-warning-banner mb-3">
          <i class="bx bx-error-circle banner-icon"></i>
          <div class="banner-text">{{ errorMessage }}</div>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <!-- Username Input Group -->
          <div class="form-group-custom">
            <label class="form-label-custom">Username / NIP</label>
            <div
              class="input-box-modern"
              :class="{ 'has-error': errors.username }"
            >
              <div class="icon-box"><i class="bx bx-user"></i></div>
              <input
                type="text"
                v-model="form.username"
                placeholder="Masukkan Username atau NIP Anda"
                autocomplete="username"
              />
            </div>
            <div v-if="errors.username" class="error-message">
              <div class="error-icon-wrapper">
                <i class="bx bx-error-circle error-icon"></i>
              </div>
              <span class="error-text">{{ errors.username }}</span>
            </div>
          </div>

          <!-- Password Input Group -->
          <div class="form-group-custom">
            <label class="form-label-custom">Kata Sandi / Password</label>
            <div
              class="input-box-modern"
              :class="{ 'has-error': errors.password }"
            >
              <div class="icon-box"><i class="bx bx-lock-alt"></i></div>
              <input
                :type="showPassword ? 'text' : 'password'"
                v-model="form.password"
                placeholder="Masukkan Kata Sandi Anda"
                autocomplete="current-password"
              />
              <button
                type="button"
                class="toggle-password-btn"
                @click="showPassword = !showPassword"
                :title="
                  showPassword
                    ? 'Sembunyikan Kata Sandi'
                    : 'Tampilkan Kata Sandi'
                "
              >
                <i :class="showPassword ? 'bx bx-show' : 'bx bx-hide'"></i>
              </button>
            </div>
            <div v-if="errors.password" class="error-message">
              <div class="error-icon-wrapper">
                <i class="bx bx-error-circle error-icon"></i>
              </div>
              <span class="error-text">{{ errors.password }}</span>
            </div>
          </div>

          <!-- Remember Me & Forgot Password Row -->
          <div class="remember-forgot-row">
            <label class="custom-checkbox">
              <input type="checkbox" v-model="form.remember" />
              <span class="checkmark"></span>
              <span>Ingat Saya</span>
            </label>
            <a
              href="javascript:void(0)"
              class="forgot-link"
              @click="handleForgot"
            >
              Lupa Kata Sandi?
            </a>
          </div>

          <!-- Primary Submit Button using Reusable ButtonLoading Component -->
          <ButtonLoading
            v-on:click="handleLogin"
            type="submit"
            variant="primary"
            :loading="isLoading"
            loading-animation="spinner"
            loading-text="Memverifikasi Akses..."
            icon="bx bx-log-in-circle fs-5"
            block
            size="md"
          >
            Masuk ke CRO
          </ButtonLoading>
        </form>

        <div class="form-footer-section">
          <div class="security-banner">
            <i class="bx bx-shield-quarter shield-icon"></i>
            <span>Akses Terbatas Khusus Pegawai BGI</span>
          </div>
          <p class="copyright-text">
            &copy; {{ new Date().getFullYear() }} PT Bringin Gigantara. All
            rights reserved.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./css/Auth.css";
</style>
