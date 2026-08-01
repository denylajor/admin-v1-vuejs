<script setup>
import { computed } from "vue";

const props = defineProps({
  label: {
    type: String,
    default: "",
  },
  icon: {
    type: String,
    default: "bx bx-edit-alt",
  },
  variant: {
    type: String,
    default: "soft", // 'soft' (glass amber), 'solid' (gradient gold), 'outline' (bordered)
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
    default: "Edit Data",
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
    "btn-modern-edit",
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
   MODERN EDIT BUTTON STYLING (GLOBAL ACCESSIBLE)
======================================================== */
.btn-action-modern.btn-modern-edit {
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
  box-shadow: 0 2px 5px rgba(245, 158, 11, 0.08);
  white-space: nowrap;
  outline: none;
}

/* SIZES */
.btn-modern-edit.btn-size-sm {
  height: 34px;
  min-width: 34px;
  padding: 0 0.65rem;
  font-size: 0.82rem;
}
.btn-modern-edit.btn-size-sm.icon-only {
  padding: 0;
  width: 34px;
}

.btn-modern-edit.btn-size-md {
  height: 40px;
  min-width: 40px;
  padding: 0 1rem;
  font-size: 0.88rem;
  border-radius: 10px;
}
.btn-modern-edit.btn-size-md.icon-only {
  padding: 0;
  width: 40px;
}

.btn-modern-edit.btn-size-lg {
  height: 46px;
  min-width: 46px;
  padding: 0 1.35rem;
  font-size: 0.95rem;
  border-radius: 12px;
}
.btn-modern-edit.btn-size-lg.icon-only {
  padding: 0;
  width: 46px;
}

/* VARIANT: SOFT (Glass Amber / Orange) */
.btn-modern-edit.btn-variant-soft {
  background: rgba(245, 158, 11, 0.12);
  color: #d97706;
  border: 1px solid rgba(245, 158, 11, 0.3);
  backdrop-filter: blur(8px);
}
.btn-modern-edit.btn-variant-soft:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.24), rgba(217, 119, 6, 0.32));
  color: #b45309;
  border-color: rgba(245, 158, 11, 0.65);
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 16px rgba(245, 158, 11, 0.32);
}

/* VARIANT: SOLID (Vibrant Gold/Amber Gradient) */
.btn-modern-edit.btn-variant-solid {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: #ffffff;
  border: none;
  box-shadow: 0 3px 10px rgba(245, 158, 11, 0.3);
}
.btn-modern-edit.btn-variant-solid:hover:not(:disabled) {
  background: linear-gradient(135deg, #fbbf24 0%, #b45309 100%);
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 18px rgba(245, 158, 11, 0.48);
  color: #ffffff;
}

/* VARIANT: OUTLINE */
.btn-modern-edit.btn-variant-outline {
  background: #ffffff;
  color: #d97706;
  border: 1px solid #f59e0b;
}
.btn-modern-edit.btn-variant-outline:hover:not(:disabled) {
  background: #fffbeb;
  color: #b45309;
  border-color: #d97706;
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 6px 16px rgba(245, 158, 11, 0.22);
}

/* MICRO ANIMATIONS & INTERACTION */
.btn-modern-edit:active:not(:disabled) {
  transform: scale(0.96) translateY(-1px);
}

.btn-modern-edit:hover:not(:disabled) .btn-icon i {
  transform: rotate(16deg) scale(1.18);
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
.btn-modern-edit.is-disabled,
.btn-modern-edit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

/* SHIMMER EFFECT FOR LOADING */
.btn-shimmer-effect {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.4) 50%,
    transparent 100%
  );
  animation: btnEditShimmer 1.2s infinite;
}

@keyframes btnEditShimmer {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}
</style>
