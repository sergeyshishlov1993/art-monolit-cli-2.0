<script setup lang="ts">
interface Props {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'gold'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
})
</script>

<template>
  <span class="b-badge" :class="`b-badge--${props.variant}`">
    <slot />
  </span>
</template>

<style scoped>
.b-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 2px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid;
}
.b-badge--default {
  background: var(--bg-card);
  color: var(--text-secondary);
  border-color: var(--border);
}
.b-badge--gold {
  background: color-mix(in srgb, var(--gold) 10%, transparent);
  color: var(--gold);
  border-color: color-mix(in srgb, var(--gold) 30%, transparent);
}
.b-badge--success {
  background: color-mix(in srgb, var(--success) 10%, transparent);
  color: var(--success);
  border-color: color-mix(in srgb, var(--success) 30%, transparent);
}
.b-badge--warning {
  background: color-mix(in srgb, var(--warning) 10%, transparent);
  color: var(--warning);
  border-color: color-mix(in srgb, var(--warning) 30%, transparent);
}
.b-badge--danger {
  background: color-mix(in srgb, var(--error) 10%, transparent);
  color: var(--error);
  border-color: color-mix(in srgb, var(--error) 30%, transparent);
}
.b-badge--info {
  background: color-mix(in srgb, var(--info) 10%, transparent);
  color: var(--info);
  border-color: color-mix(in srgb, var(--info) 30%, transparent);
}
</style>
