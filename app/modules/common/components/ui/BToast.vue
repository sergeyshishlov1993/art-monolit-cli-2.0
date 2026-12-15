<script setup lang="ts">
import { useToast } from '~/modules/common/composables/useToast'

const { toasts } = useToast()
</script>

<template>
  <Teleport to="body">
    <TransitionGroup name="toast" tag="div" class="toast-container">
      <div
          v-for="toast in toasts"
          :key="toast.id"
          class="toast glass glass--dense"
          :class="`toast--${toast.type}`"
      >
        <BIcon v-if="toast.type === 'success'" class="toast__icon" name="check-circle" size="inherit" />
        <BIcon v-else class="toast__icon" name="exclamation-circle" size="inherit" />
        <span class="toast__text">{{ toast.message }}</span>
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<style scoped>
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.toast {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  min-width: 280px;
  max-width: 420px;
  position: relative;
}

.toast--success {
  color: var(--success);
}

.toast--error {
  color: var(--error);
}

.toast__icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.toast__text {
  line-height: 1.4;
}

.toast-enter-active {
  transition: all 0.3s ease;
}

.toast-leave-active {
  transition: all 0.2s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(40px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(40px);
}

@media (max-width: 600px) {
  .toast-container {
    top: 12px;
    right: 12px;
    left: 12px;
  }

  .toast {
    min-width: unset;
    max-width: unset;
  }
}
</style>