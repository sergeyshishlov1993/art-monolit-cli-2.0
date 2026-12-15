<script setup lang="ts">
// Заглушки завантаження, як у CRM: rows — рядки в <tbody>, cards — картки на телефоні, form — сторінка редагування
type Col = 'title' | 'bar' | 'badge' | 'thumb' | 'actions'

withDefaults(defineProps<{
  variant: 'rows' | 'cards' | 'form'
  cols?: Col[]
  count?: number
}>(), {
  cols: () => [],
  count: 8,
})

const barWidths = ['96px', '64px', '112px', '48px', '80px', '56px']
</script>

<template>
  <template v-if="variant === 'rows'">
    <tr v-for="row in count" :key="row" class="admin-skeleton-row">
      <td v-for="(col, index) in cols" :key="index">
        <span v-if="col === 'title'" class="admin-skeleton-title">
          <BSkeleton height="14px" radius="7px" :width="row % 2 ? '128px' : '160px'" />
          <BSkeleton height="12px" radius="6px" width="80px" />
        </span>
        <span v-else-if="col === 'actions'" class="admin-skeleton-actions">
          <BSkeleton width="28px" height="28px" radius="50%" />
          <BSkeleton width="28px" height="28px" radius="50%" />
        </span>
        <BSkeleton v-else-if="col === 'thumb'" width="40px" height="40px" />
        <BSkeleton v-else-if="col === 'badge'" width="74px" height="24px" radius="6px" />
        <BSkeleton v-else height="14px" radius="7px" :width="barWidths[(index + row) % barWidths.length]" />
      </td>
    </tr>
  </template>

  <template v-else-if="variant === 'cards'">
    <div v-for="card in count" :key="card" class="admin-card admin-skeleton-card">
      <BSkeleton height="16px" width="60%" />
      <BSkeleton height="12px" />
      <BSkeleton height="12px" />
      <BSkeleton height="28px" width="64px" />
    </div>
  </template>

  <div v-else aria-busy="true">
    <div class="admin-edit__header admin-skeleton-card">
      <BSkeleton height="14px" width="80px" />
      <BSkeleton height="24px" width="240px" />
    </div>
    <div class="admin-edit__body">
      <div class="admin-edit__main">
        <div v-for="card in 2" :key="card" class="admin-card admin-skeleton-card">
          <BSkeleton height="18px" width="120px" />
          <BSkeleton height="40px" radius="10px" />
          <BSkeleton height="40px" radius="10px" />
          <BSkeleton height="84px" radius="10px" />
        </div>
      </div>
      <div class="admin-edit__side">
        <div v-for="card in 3" :key="card" class="admin-card admin-skeleton-card">
          <BSkeleton height="18px" width="100px" />
          <BSkeleton height="40px" radius="10px" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-skeleton-title,
.admin-skeleton-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.admin-skeleton-card {
  gap: 14px;
}

.admin-skeleton-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
