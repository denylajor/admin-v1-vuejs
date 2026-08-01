<script setup>
import { computed } from "vue";

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  onClick: {
    type: Function,
    default: () => {},
  },
  type: {
    type: String,
    default: "button",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  variant: {
    type: String,
    default: "primary", // primary, warning, success, danger, outline, glass
  },
  loadingAnimation: {
    type: String,
    default: "spinner", // spinner, dots, shimmer, pulse
  },
  loadingText: {
    type: String,
    default: "Memproses...",
  },
  icon: {
    type: String,
    default: "",
  },
  block: {
    type: Boolean,
    default: false,
  },
  size: {
    type: String,
    default: "md", // sm, md, lg
  },
});

const emit = defineEmits(["click"]);

const handleClick = (event) => {
  if (!props.loading && !props.disabled) {
    emit("click", event);
  }
};

const buttonClasses = computed(() => {
  return [
    "btn-modern-auth",
    `btn-variant-${props.variant}`,
    `btn-size-${props.size}`,
    {
      "btn-block": props.block,
      "is-loading": props.loading,
      "is-disabled": props.disabled,
    },
  ];
});
</script>

<template>
  <button
    :type="type"
    :class="buttonClasses"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <!-- Background Shimmer Wave animation when loadingAnimation == 'shimmer' -->
    <span
      v-if="loading && loadingAnimation === 'shimmer'"
      class="loading-shimmer-wave"
    ></span>

    <!-- Content Container -->
    <div class="btn-content-wrapper" :class="{ 'fade-content': loading }">
      <!-- Loading State -->
      <template v-if="loading">
        <!-- 1. Spinner Animation -->
        <span
          v-if="
            loadingAnimation === 'spinner' || loadingAnimation === 'shimmer'
          "
          class="spinner-wrapper"
        >
          <svg
            class="circular-spinner"
            viewBox="25 25 50 50"
            width="22"
            height="22"
          >
            <circle
              class="spinner-path"
              cx="50"
              cy="50"
              r="20"
              fill="none"
              stroke-width="5"
              stroke-miterlimit="10"
            ></circle>
          </svg>
        </span>

        <!-- 2. Bouncing Dots Animation -->
        <span v-else-if="loadingAnimation === 'dots'" class="dots-wrapper">
          <span class="dot dot-1"></span>
          <span class="dot dot-2"></span>
          <span class="dot dot-3"></span>
        </span>

        <!-- 3. Pulse Ring Animation -->
        <span v-else-if="loadingAnimation === 'pulse'" class="pulse-wrapper">
          <span class="pulse-ring"></span>
          <i class="bx bx-loader-circle spinning fs-5"></i>
        </span>

        <span class="loading-label ms-2">{{ loadingText }}</span>
      </template>

      <!-- Normal State -->
      <template v-else>
        <i v-if="icon" :class="icon" class="btn-icon"></i>
        <span class="btn-label"><slot></slot></span>
      </template>
    </div>
  </button>
</template>

<style scoped>
/* Base Button Styling */
.btn-modern-auth {
  position: relative;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  font-family: inherit;
  font-weight: 700;
  letter-spacing: 0.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  outline: none;
  user-select: none;
  z-index: 1;
}

/* Sizes */
.btn-size-sm {
  height: 42px;
  padding: 0 16px;
  font-size: 0.85rem;
  border-radius: 10px;
}

.btn-size-md {
  height: 54px;
  padding: 0 24px;
  font-size: 0.96rem;
}

.btn-size-lg {
  height: 60px;
  padding: 0 32px;
  font-size: 1.05rem;
  border-radius: 16px;
}

.btn-block {
  width: 100%;
  display: flex;
}

/* Variants */
.btn-variant-primary {
  background: linear-gradient(135deg, #003a70 0%, #0058ab 100%);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(0, 58, 112, 0.28);
}

.btn-variant-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #004585 0%, #0065c4 100%);
  box-shadow: 0 14px 28px rgba(0, 58, 112, 0.38);
}

.btn-variant-warning {
  background: linear-gradient(135deg, #ff9e1b 0%, #ff7a00 100%);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(255, 158, 27, 0.3);
}

.btn-variant-warning:hover:not(:disabled) {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #ffae3d 0%, #ff8c1a 100%);
  box-shadow: 0 14px 28px rgba(255, 158, 27, 0.42);
}

.btn-variant-success {
  background: linear-gradient(135deg, #28c76f 0%, #1a9e55 100%);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(40, 199, 111, 0.28);
}

.btn-variant-success:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(40, 199, 111, 0.38);
}

.btn-variant-danger {
  background: linear-gradient(135deg, #ea5455 0%, #bd2130 100%);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(234, 84, 85, 0.28);
}

.btn-variant-danger:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(234, 84, 85, 0.38);
}

.btn-variant-outline {
  background: transparent;
  color: #003a70;
  border: 2px solid #003a70;
  box-shadow: none;
}

.btn-variant-outline:hover:not(:disabled) {
  background: rgba(0, 58, 112, 0.08);
  transform: translateY(-2px);
}

.btn-variant-glass {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.btn-variant-glass:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-2px);
}

/* Active & Disabled States */
.btn-modern-auth:active:not(:disabled) {
  transform: translateY(0) scale(0.99);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-modern-auth.is-disabled,
.btn-modern-auth:disabled {
  opacity: 0.85;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

/* Content Wrapper */
.btn-content-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  position: relative;
  z-index: 2;
  width: 100%;
  transition: all 0.25s ease;
}

.btn-icon {
  font-size: 1.25rem;
  transition: transform 0.25s ease;
}

.btn-modern-auth:hover:not(:disabled) .btn-icon {
  transform: scale(1.15) rotate(-5deg);
}

.btn-label,
.loading-label {
  display: inline-flex;
  align-items: center;
  font-size: inherit;
}

/* =========================================================
   ANIMATIONS & LOADERS
   ========================================================= */

/* 1. Circular SVG Spinner */
.spinner-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.circular-spinner {
  animation: rotate 1.6s linear infinite;
  transform-origin: center center;
}

.spinner-path {
  stroke: currentColor;
  stroke-linecap: round;
  animation: dash 1.4s ease-in-out infinite;
}

@keyframes rotate {
  100% {
    transform: rotate(360deg);
  }
}

@keyframes dash {
  0% {
    stroke-dasharray: 1, 200;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 89, 200;
    stroke-dashoffset: -35px;
  }
  100% {
    stroke-dasharray: 89, 200;
    stroke-dashoffset: -124px;
  }
}

/* 2. Bouncing Dots */
.dots-wrapper {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 20px;
}

.dot {
  width: 7px;
  height: 7px;
  background-color: currentColor;
  border-radius: 50%;
  animation: bounceDot 1.4s infinite ease-in-out both;
}

.dot-1 {
  animation-delay: -0.32s;
}
.dot-2 {
  animation-delay: -0.16s;
}

@keyframes bounceDot {
  0%,
  80%,
  100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1.2);
    opacity: 1;
  }
}

/* 3. Pulse Ring */
.pulse-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.pulse-ring {
  position: absolute;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid currentColor;
  animation: pulseRingAnim 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
}

@keyframes pulseRingAnim {
  0% {
    transform: scale(0.6);
    opacity: 1;
  }
  100% {
    transform: scale(1.6);
    opacity: 0;
  }
}

.spinning {
  animation: spinBoxIcon 1s linear infinite;
}

@keyframes spinBoxIcon {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* 4. Shimmer Background Wave */
.loading-shimmer-wave {
  position: absolute;
  top: 0;
  left: -100%;
  width: 200%;
  height: 100%;
  background: linear-gradient(
    115deg,
    transparent 20%,
    rgba(255, 255, 255, 0.25) 40%,
    rgba(255, 255, 255, 0.35) 50%,
    rgba(255, 255, 255, 0.25) 60%,
    transparent 80%
  );
  animation: shimmerWaveMove 2s infinite linear;
  z-index: 1;
  pointer-events: none;
}

@keyframes shimmerWaveMove {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}
</style>
