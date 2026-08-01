<script setup>
import { computed } from "vue";

const props = defineProps({
  label: {
    type: String,
    default: "",
  },
  icon: {
    type: String,
    default: "bx bx-check-circle",
  },
  variant: {
    type: String,
    default: "soft", // 'soft' (glass emerald/mint), 'solid' (gradient green), 'outline' (bordered)
  },
  size: {
    type: String,
    default: "sm", // 'sm' (icon-only 34px or compact), 'md' (standard), 'lg' (large)
  },
  loading: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  tooltip: {
    type: String,
    default: "Setujui Data",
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
    "btn-action-modern",
    "btn-modern-approve",
    `btn-variant-${props.variant}`,
    `btn-size-${props.size}`,
    {
      "is-loading": props.loading,
      "is-disabled": props.disabled,
      "icon-only": !props.label && !Object.keys($slots || {}).length,
    },
  ];
});
</script>

<template>
  <button
    type="button"
    :class="buttonClasses"
    :disabled="disabled || loading"
    :title="tooltip"
    @click="handleClick"
  >
    <!-- Shimmer loading background effect -->
    <span v-if="loading" class="btn-shimmer-effect"></span>

    <!-- Loading Spinner -->
    <span v-if="loading" class="btn-spinner-icon">
      <i class="bx bx-loader-alt bx-spin"></i>
    </span>

    <!-- Normal Icon -->
    <span v-else-if="icon" class="btn-icon">
      <i :class="icon"></i>
    </span>

    <!-- Label / Slot Content -->
    <span v-if="label || $slots.default" class="btn-label">
      <slot>{{ label }}</slot>
    </span>
  </button>
</template>

<style>
/* ========================================================
   MODERN APPROVE BUTTON STYLING (GLOBAL ACCESSIBLE)
======================================================== */
.btn-action-modern.btn-modern-approve {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-family: inherit;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 5px rgba(16, 185, 129, 0.08);
  white-space: nowrap;
  outline: none;
}

/* SIZES */
.btn-modern-approve.btn-size-sm {
  height: 34px;
  min-width: 34px;
  padding: 0 0.65rem;
  font-size: 0.82rem;
}
.btn-modern-approve.btn-size-sm.icon-only {
  padding: 0;
  width: 34px;
}

.btn-modern-approve.btn-size-md {
  height: 40px;
  min-width: 40px;
  padding: 0 1rem;
  font-size: 0.88rem;
  border-radius: 10px;
}
.btn-modern-approve.btn-size-md.icon-only {
  padding: 0;
  width: 40px;
}

.btn-modern-approve.btn-size-lg {
  height: 46px;
  min-width: 46px;
  padding: 0 1.35rem;
  font-size: 0.95rem;
  border-radius: 12px;
}
.btn-modern-approve.btn-size-lg.icon-only {
  padding: 0;
  width: 46px;
}

/* VARIANT: SOFT (Glass Emerald / Mint) */
.btn-modern-approve.btn-variant-soft {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.3);
  backdrop-filter: blur(8px);
}
.btn-modern-approve.btn-variant-soft:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.24), rgba(5, 150, 105, 0.32));
  color: #047857;
  border-color: rgba(16, 185, 129, 0.65);
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 16px rgba(16, 185, 129, 0.32);
}

/* VARIANT: SOLID (Vibrant Emerald Gradient) */
.btn-modern-approve.btn-variant-solid {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: #ffffff;
  border: none;
  box-shadow: 0 3px 10px rgba(16, 185, 129, 0.3);
}
.btn-modern-approve.btn-variant-solid:hover:not(:disabled) {
  background: linear-gradient(135deg, #34d399 0%, #047857 100%);
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 18px rgba(16, 185, 129, 0.48);
  color: #ffffff;
}

/* VARIANT: OUTLINE */
.btn-modern-approve.btn-variant-outline {
  background: #ffffff;
  color: #10b981;
  border: 1px solid #10b981;
}
.btn-modern-approve.btn-variant-outline:hover:not(:disabled) {
  background: #ecfdf5;
  color: #047857;
  border-color: #059669;
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 16px rgba(16, 185, 129, 0.22);
}

/* MICRO ANIMATIONS & INTERACTION */
.btn-modern-approve:active:not(:disabled) {
  transform: scale(0.96) translateY(-1px);
}

.btn-modern-approve:hover:not(:disabled) .btn-icon i {
  transform: scale(1.22) rotate(-10deg);
  display: inline-block;
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.btn-icon i {
  font-size: 1.15em;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.28s ease;
}

.btn-label {
  line-height: 1;
}

/* DISABLED STATE */
.btn-modern-approve.is-disabled,
.btn-modern-approve:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}
</style>
