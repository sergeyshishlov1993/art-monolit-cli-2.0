<script setup lang="ts">
import AdminSkeleton from '~/modules/admin/components/AdminSkeleton.vue'
definePageMeta({ layout: 'admin' })

const route = useRoute()
const router = useRouter()

onMounted(() => {
  router.replace(`/admin/products/${route.params.id}/edit`)
})
</script>

<template>
  <AdminSkeleton variant="form" />
</template>
