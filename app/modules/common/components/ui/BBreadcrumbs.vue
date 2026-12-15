<script setup lang="ts">
interface BreadcrumbItem {
  label: string
  to?: string
}

const props = defineProps<{
  items: BreadcrumbItem[]
}>()

const siteUrl = useRuntimeConfig().public.siteUrl

const jsonLd = computed(() => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Головна', item: `${siteUrl}/` },
    ...props.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name: item.label,
      ...(item.to ? { item: `${siteUrl}${item.to}` } : {}),
    })),
  ],
}))

useHead({
  script: [{ key: 'ld-breadcrumbs', type: 'application/ld+json', innerHTML: jsonLd }],
})
</script>

<template>
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <ol class="breadcrumbs__list">
      <li class="breadcrumbs__item">
        <NuxtLink to="/" class="breadcrumbs__link">
          <BIcon class="breadcrumbs__home" name="home" size="inherit" />
        </NuxtLink>
      </li>
      <li v-for="(item, index) in items" :key="index" class="breadcrumbs__item">
        <BIcon class="breadcrumbs__separator" name="chevron-right" size="inherit" />
        <NuxtLink v-if="item.to" :to="item.to" class="breadcrumbs__link">
          {{ item.label }}
        </NuxtLink>
        <span v-else class="breadcrumbs__current">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumbs {
  padding: 16px 0;
}

.breadcrumbs__list {
  display: flex;
  align-items: center;
  gap: 6px;
  list-style: none;
  margin: 0;
  padding: 0;
  flex-wrap: wrap;
}

.breadcrumbs__item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.breadcrumbs__home {
  width: 16px;
  height: 16px;
}

.breadcrumbs__separator {
  width: 12px;
  height: 12px;
  color: var(--text-muted);
  opacity: 0.5;
}

.breadcrumbs__link {
  font-size: 13px;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s;
}

.breadcrumbs__link:hover {
  color: var(--gold);
}

.breadcrumbs__current {
  font-size: 13px;
  color: var(--text-primary);
  font-weight: 500;
}
</style>