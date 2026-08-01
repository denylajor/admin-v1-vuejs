<script setup>
import { ref, onMounted, onUnmounted, defineExpose } from "vue";

const props = defineProps({
  id: {
    type: String,
    default: "baseModal",
  },
  title: {
    type: String,
    default: "",
  },
  size: {
    type: String,
    default: "md",
  },
  centered: {
    type: Boolean,
    default: true,
  },
});

const modalRef = ref();
let bsModal = null;

onMounted(() => {
  if (window.bootstrap && window.bootstrap.Modal) {
    bsModal = new window.bootstrap.Modal(modalRef.value, {
      backdrop: "static",
      keyboard: false,
    });
  }
});

onUnmounted(() => {
  if (bsModal) {
    bsModal.dispose();
  }
});

const show = () => {
  bsModal.show();
};

const hide = () => {
  bsModal.hide();
};

defineExpose({
  show,
  hide,
});

const emit = defineEmits(["submit"]);

const handleSubmit = () => {
  emit("submit");
};
</script>

<template>
  <div ref="modalRef" class="modal fade" tabindex="-1" aria-hidden="true">
    <div
      class="modal-dialog"
      :class="{
        'modal-sm': size === 'sm',
        'modal-lg': size === 'lg',
        'modal-xl': size === 'xl',
        'modal-dialog-centered': centered,
      }"
      role="document"
    >
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">
            {{ title }}
          </h5>

          <button
            type="button"
            class="btn-close"
            aria-label="Close"
            @click="hide"
          ></button>
        </div>

        <div class="modal-body">
          <slot />
        </div>

        <div class="modal-footer" v-if="$slots.footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </div>
</template>
