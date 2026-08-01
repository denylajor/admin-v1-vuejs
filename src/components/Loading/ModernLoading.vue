<script setup>
import { computed } from "vue";

const props = defineProps({
  variant: {
    type: String,
    default: "spinner", // options: 'spinner', 'table-skeleton', 'card-skeleton', 'dots', 'pulse'
  },
  text: {
    type: String,
    default: "Memuat Data...",
  },
  subtext: {
    type: String,
    default: "Mohon tunggu sebentar, data sedang dipersiapkan dari server",
  },
  size: {
    type: String,
    default: "md", // options: 'sm', 'md', 'lg', 'xl'
  },
  overlay: {
    type: Boolean,
    default: false,
  },
  rows: {
    type: Number,
    default: 6,
  },
  columns: {
    type: Number,
    default: 5,
  },
  icon: {
    type: String,
    default: "bx bx-data",
  },
  themeColor: {
    type: String,
    default: "primary", // options: 'primary', 'warning', 'success', 'info'
  },
});

const sizeClass = computed(() => {
  switch (props.size) {
    case "sm":
      return "modern-loader-sm";
    case "lg":
      return "modern-loader-lg";
    case "xl":
      return "modern-loader-xl";
    default:
      return "modern-loader-md";
  }
});
</script>

<template>
  <div
    class="modern-loading-container"
    :class="{ 'is-overlay': overlay, [sizeClass]: true }"
  >
    <!-- VARIANT 1: SPINNER / CARD LOADER (Default) -->
    <div v-if="variant === 'spinner' || variant === 'pulse'" class="loading-card-wrapper fade-in">
      <div class="loading-card-inner">
        <!-- Glowing Background Accent -->
        <div class="loading-glow-backdrop"></div>

        <!-- Spinner Visual -->
        <div class="spinner-visual-area">
          <div class="spinner-ring-outer"></div>
          <div class="spinner-ring-inner"></div>
          <div class="spinner-center-icon">
            <i :class="icon"></i>
          </div>
        </div>

        <!-- Text Area -->
        <div class="loading-text-area mt-4 text-center">
          <div class="d-flex align-items-center justify-content-center gap-2 mb-1">
            <span class="status-pulse-dot"></span>
            <h6 class="loading-title mb-0">{{ text }}</h6>
          </div>
          <p v-if="subtext" class="loading-subtext mb-0">{{ subtext }}</p>
        </div>

        <!-- Animated Progress / Shimmer Bar -->
        <div class="loading-progress-track mt-4">
          <div class="loading-progress-bar"></div>
        </div>
      </div>
    </div>

    <!-- VARIANT 2: TABLE SKELETON (Ideal for Datatables across all menus) -->
    <div v-else-if="variant === 'table-skeleton'" class="table-skeleton-wrapper fade-in w-100">
      <div class="card border-0 shadow-sm rounded-3 overflow-hidden">
        <!-- Skeleton Header & Controls -->
        <div class="card-header bg-white p-4 border-bottom">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div class="d-flex align-items-center gap-3">
              <div class="shimmer-box rounded" style="width: 180px; height: 28px;"></div>
              <div class="shimmer-box rounded-pill" style="width: 80px; height: 24px;"></div>
            </div>
            <div class="d-flex gap-2">
              <div class="shimmer-box rounded" style="width: 90px; height: 34px;"></div>
              <div class="shimmer-box rounded" style="width: 90px; height: 34px;"></div>
              <div class="shimmer-box rounded" style="width: 160px; height: 34px;"></div>
            </div>
          </div>
        </div>

        <!-- Skeleton Table Body -->
        <div class="card-body p-0">
          <div class="table-responsive">
            <table class="table table-hover mb-0">
              <thead class="bg-light">
                <tr>
                  <th v-for="col in columns" :key="`th-${col}`" class="py-3 px-4">
                    <div
                      class="shimmer-box rounded"
                      :style="{ width: `${Math.max(60, Math.floor(Math.random() * 60) + 60)}px`, height: '16px' }"
                    ></div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in rows" :key="`tr-${row}`">
                  <td v-for="col in columns" :key="`td-${row}-${col}`" class="py-3 px-4 align-middle">
                    <div
                      class="shimmer-box rounded"
                      :style="{
                        width: col === 1 ? '40px' : col === 2 ? '150px' : `${Math.floor(Math.random() * 50) + 70}%`,
                        height: '16px'
                      }"
                    ></div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Skeleton Footer / Pagination -->
        <div class="card-footer bg-white p-3 border-top d-flex justify-content-between align-items-center">
          <div class="shimmer-box rounded" style="width: 200px; height: 16px;"></div>
          <div class="d-flex gap-1">
            <div class="shimmer-box rounded" style="width: 60px; height: 30px;"></div>
            <div class="shimmer-box rounded" style="width: 30px; height: 30px;"></div>
            <div class="shimmer-box rounded" style="width: 30px; height: 30px;"></div>
            <div class="shimmer-box rounded" style="width: 60px; height: 30px;"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- VARIANT 3: CARD SKELETON (For Dashboard / Grid widgets) -->
    <div v-else-if="variant === 'card-skeleton'" class="row g-4 w-100 fade-in">
      <div v-for="n in (rows || 4)" :key="`card-${n}`" class="col-12 col-sm-6 col-xl-3">
        <div class="card border-0 shadow-sm p-3 h-100 position-relative overflow-hidden">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div class="shimmer-box rounded-circle" style="width: 48px; height: 48px;"></div>
            <div class="shimmer-box rounded-pill" style="width: 65px; height: 22px;"></div>
          </div>
          <div class="shimmer-box rounded mb-2" style="width: 60%; height: 14px;"></div>
          <div class="shimmer-box rounded mb-3" style="width: 85%; height: 26px;"></div>
          <div class="pt-2 border-top d-flex justify-content-between mt-auto">
            <div class="shimmer-box rounded" style="width: 45%; height: 12px;"></div>
            <div class="shimmer-box rounded" style="width: 35%; height: 12px;"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- VARIANT 4: DOTS / WAVE LOADER (Compact / Inline) -->
    <div v-else-if="variant === 'dots'" class="loading-dots-wrapper py-3 text-center fade-in">
      <div class="d-flex justify-content-center align-items-center gap-2 mb-2">
        <div class="dot-bounce dot-1"></div>
        <div class="dot-bounce dot-2"></div>
        <div class="dot-bounce dot-3"></div>
      </div>
      <span class="text-muted fw-semibold" style="font-size: 0.9rem;">{{ text }}</span>
    </div>
  </div>
</template>

<style scoped>
/* ========================================================
   CONTAINER & OVERLAY STYLES
======================================================== */
.modern-loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 2rem 1rem;
  box-sizing: border-box;
}

.modern-loading-container.is-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

/* ========================================================
   VARIANT 1: SPINNER / CARD WRAPPER
======================================================== */
.loading-card-wrapper {
  position: relative;
  max-width: 440px;
  width: 100%;
}

.loading-card-inner {
  position: relative;
  background: #ffffff;
  border: 1px solid rgba(0, 58, 112, 0.1);
  border-radius: 20px;
  padding: 2.5rem 2rem;
  box-shadow: 0 15px 35px -10px rgba(0, 58, 112, 0.12),
              0 5px 15px -5px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
}

.loading-glow-backdrop {
  position: absolute;
  top: -50%;
  left: 50%;
  transform: translateX(-50%);
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, rgba(0, 58, 112, 0.08) 0%, rgba(255, 158, 27, 0.05) 50%, transparent 70%);
  filter: blur(25px);
  z-index: 0;
  pointer-events: none;
}

/* Spinner Visuals */
.spinner-visual-area {
  position: relative;
  width: 90px;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.modern-loader-sm .spinner-visual-area {
  width: 64px;
  height: 64px;
}

.modern-loader-lg .spinner-visual-area {
  width: 120px;
  height: 120px;
}

.spinner-ring-outer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 3.5px solid transparent;
  border-top-color: #003a70;
  border-right-color: #ff9e1b;
  animation: spinOuter 1.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
}

.spinner-ring-inner {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  bottom: 12px;
  border-radius: 50%;
  border: 3px solid transparent;
  border-bottom-color: #003a70;
  border-left-color: #ff9e1b;
  opacity: 0.85;
  animation: spinInner 1.1s linear infinite;
}

.spinner-center-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(0, 58, 112, 0.08) 0%, rgba(255, 158, 27, 0.12) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #003a70;
  font-size: 1.6rem;
  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.8);
  animation: iconPulse 2s ease-in-out infinite;
}

.modern-loader-sm .spinner-center-icon {
  width: 36px;
  height: 36px;
  font-size: 1.2rem;
}

.modern-loader-lg .spinner-center-icon {
  width: 64px;
  height: 64px;
  font-size: 2.2rem;
}

/* Typography & Status */
.loading-title {
  font-weight: 700;
  color: #1e293b;
  letter-spacing: -0.3px;
  font-size: 1.1rem;
}

.loading-subtext {
  font-size: 0.84rem;
  color: #64748b;
  line-height: 1.5;
  max-width: 320px;
}

.status-pulse-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: #28c76f;
  box-shadow: 0 0 0 0 rgba(40, 199, 111, 0.7);
  animation: pulseDot 1.5s infinite;
}

/* Progress / Shimmer Track */
.loading-progress-track {
  width: 100%;
  height: 5px;
  background: #f1f5f9;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.loading-progress-bar {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 45%;
  background: linear-gradient(90deg, #003a70, #ff9e1b, #003a70);
  background-size: 200% 100%;
  border-radius: 10px;
  animation: progressMove 1.8s ease-in-out infinite, gradientShift 2.5s linear infinite;
}

/* ========================================================
   SHIMMER / SKELETON EFFECTS
======================================================== */
.shimmer-box {
  background: #f1f5f9;
  background-image: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0,
    rgba(255, 255, 255, 0.7) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  background-size: 200% 100%;
  background-repeat: no-repeat;
  animation: shimmerAnim 1.5s infinite linear;
}

/* ========================================================
   DOTS / BOUNCE
======================================================== */
.dot-bounce {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background-color: #003a70;
  animation: dotBounce 1.4s infinite ease-in-out both;
}

.dot-1 {
  animation-delay: -0.32s;
  background-color: #003a70;
}
.dot-2 {
  animation-delay: -0.16s;
  background-color: #ff9e1b;
}
.dot-3 {
  background-color: #28c76f;
}

/* ========================================================
   KEYFRAMES & ANIMATIONS
======================================================== */
@keyframes spinOuter {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes spinInner {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(-360deg); }
}

@keyframes iconPulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(0, 58, 112, 0.1);
  }
  50% {
    transform: scale(1.08);
    box-shadow: 0 0 15px 4px rgba(0, 58, 112, 0.15);
  }
}

@keyframes pulseDot {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(40, 199, 111, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 7px rgba(40, 199, 111, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(40, 199, 111, 0);
  }
}

@keyframes progressMove {
  0% { left: -45%; width: 45%; }
  50% { left: 40%; width: 60%; }
  100% { left: 100%; width: 45%; }
}

@keyframes gradientShift {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}

@keyframes shimmerAnim {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes dotBounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

.fade-in {
  animation: fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
