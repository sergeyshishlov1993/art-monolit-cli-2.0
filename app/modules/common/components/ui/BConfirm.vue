<script setup lang="ts">
import { useConfirm } from '~/modules/common/composables/useConfirm'

const { request, answer } = useConfirm()
const message = ref('')

// текст лишається, поки вікно плавно зникає
watch(request, value => {
  if (value) message.value = value.message
})
</script>

<template>
  <BModal :model-value="request !== null" title="Підтвердіть видалення" size="sm" @update:model-value="answer(false)">
    <p class="admin-confirm-text">{{ message }}</p>
    <template #footer>
      <BButton variant="ghost" @click="answer(false)">Скасувати</BButton>
      <BButton variant="danger" @click="answer(true)">Видалити</BButton>
    </template>
  </BModal>
</template>
