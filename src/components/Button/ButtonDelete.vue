<script setup>
import { computed } from "vue";

const props = defineProps({
  label: {
    type: String,
    default: "",
  },
  icon: {
    type: String,
    default: "bx bx-trash",
  },
  variant: {
    type: String,
    default: "soft", // 'soft' (glass crimson), 'solid' (gradient red), 'outline' (bordered)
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
    default: "Hapus Data",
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
    "btn-modern-delete",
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
   MODERN DELETE BUTTON STYLING (GLOBAL ACCESSIBLE)
======================================================== */
.btn-action-modern.btn-modern-delete {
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
  box-shadow: 0 2px 5px rgba(239, 68, 68, 0.08);
  white-space: nowrap;
  outline: none;
}

/* SIZES */
.btn-modern-delete.btn-size-sm {
  height: 34px;
  min-width: 34px;
  padding: 0 0.65rem;
  font-size: 0.82rem;
}
.btn-modern-delete.btn-size-sm.icon-only {
  padding: 0;
  width: 34px;
}

.btn-modern-delete.btn-size-md {
  height: 40px;
  min-width: 40px;
  padding: 0 1rem;
  font-size: 0.88rem;
  border-radius: 10px;
}
.btn-modern-delete.btn-size-md.icon-only {
  padding: 0;
  width: 40px;
}

.btn-modern-delete.btn-size-lg {
  height: 46px;
  min-width: 46px;
  padding: 0 1.35rem;
  font-size: 0.95rem;
  border-radius: 12px;
}
.btn-modern-delete.btn-size-lg.icon-only {
  padding: 0;
  width: 46px;
}

/* VARIANT: SOFT (Glass Rose / Crimson) */
.btn-modern-delete.btn-variant-soft {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
  backdrop-filter: blur(8px);
}
.btn-modern-delete.btn-variant-soft:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.24), rgba(220, 38, 38, 0.32));
  color: #b91c1c;
  border-color: rgba(239, 68, 68, 0.65);
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 16px rgba(239, 68, 68, 0.32);
}

/* VARIANT: SOLID (Vibrant Red Gradient) */
.btn-modern-delete.btn-variant-solid {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: #ffffff;
  border: none;
  box-shadow: 0 3px 10px rgba(239, 68, 68, 0.3);
}
.btn-modern-delete.btn-variant-solid:hover:not(:disabled) {
  background: linear-gradient(135deg, #f87171 0%, #b91c1c 100%);
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 18px rgba(239, 68, 68, 0.48);
  color: #ffffff;
}

/* VARIANT: OUTLINE */
.btn-modern-delete.btn-variant-outline {
  background: #ffffff;
  color: #ef4444;
  border: 1px solid #ef4444;
}
.btn-modern-delete.btn-variant-outline:hover:not(:disabled) {
  background: #fef2f2;
  color: #b91c1c;
  border-color: #dc2626;
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 16px rgba(239, 68, 68, 0.22);
}

/* MICRO ANIMATIONS & INTERACTION */
.btn-modern-delete:active:not(:disabled) {
  transform: scale(0.96) translateY(-1px);
}

.btn-modern-delete:hover:not(:disabled) .btn-icon i {
  animation: trashTiltShake 0.45s ease-in-out;
  display: inline-block;
}

@keyframes trashTiltShake {
  0% {
    transform: rotate(0deg) scale(1);
  }
  25% {
    transform: rotate(-16deg) scale(1.18);
  }
  50% {
    transform: rotate(14deg) scale(1.18);
  }
  75% {
    transform: rotate(-8deg) scale(1.18);
  }
  100% {
    transform: rotate(0deg) scale(1.15);
  }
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
.btn-modern-delete.is-disabled,
.btn-modern-delete:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}
</style>
