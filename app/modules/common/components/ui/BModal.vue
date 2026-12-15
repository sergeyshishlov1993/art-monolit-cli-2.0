<script setup lang="ts">
interface Props {
  modelValue: boolean
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  persistent?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function close() {
  if (!props.persistent) {
    emit('update:modelValue', false)
  }
}

function onBackdrop() {
  close()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="props.modelValue" class="b-modal__backdrop" @click.self="onBackdrop">
        <div class="b-modal glass glass--panel" :class="`b-modal--${props.size}`">
          <div class="b-modal__header">
            <h3 class="b-modal__title">{{ props.title }}</h3>
            <button type="button" class="b-modal__close" @click="close">
              <BIcon name="x-mark" size="lg" />
            </button>
          </div>
          <div class="b-modal__body">
            <slot />
          </div>
          <div v-if="$slots.footer" class="b-modal__footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.b-modal__backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--backdrop);
  padding: 20px;
}

.b-modal {
  position: relative;
  border-radius: 24px;
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
}

.b-modal--sm { max-width: 400px; }
.b-modal--md { max-width: 560px; }
.b-modal--lg { max-width: 720px; }
.b-modal--xl { max-width: 960px; }

.b-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
}

.b-modal__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: 0.03em;
}

.b-modal__close {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;
  transition: color 0.2s;
  display: flex;
}

.b-modal__close:hover {
  color: var(--text-primary);
}

.b-modal__body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

.b-modal__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid var(--border);
}

.modal-enter-active,
.modal-leave-active {
  transition: background-color 0.2s;
}

.modal-enter-active .b-modal,
.modal-leave-active .b-modal {
  transition: transform 0.2s, opacity 0.2s;
}

/* opacity на підкладці вимкнула б розмиття скла на час анімації */
.modal-enter-from,
.modal-leave-to {
  background-color: transparent;
}

.modal-enter-from .b-modal,
.modal-leave-to .b-modal {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}
</style>
