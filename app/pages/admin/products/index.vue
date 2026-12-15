<script setup lang="ts">
import { useSmoothLoading } from '~/modules/common/composables/useSmoothLoading'
import AdminSkeleton from '~/modules/admin/components/AdminSkeleton.vue'
import { useAdminCounts } from '~/modules/admin/composables/useAdminCounts'
import { useConfirm } from '~/modules/common/composables/useConfirm'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useCategoryStore } from '~/modules/category/CategoryStore'
import { useProductStore } from '~/modules/product/ProductStore'
import type { ProductFilters } from '~/modules/product/types'

const { confirmDelete } = useConfirm()
const { fetchCounts } = useAdminCounts()

definePageMeta({ layout: 'admin' })

const productStore = useProductStore()
const categoryStore = useCategoryStore()

const search = ref('')
const selectedCategoryId = ref('')
const loadMoreTrigger = ref<HTMLElement | null>(null)

let intersectionObserver: IntersectionObserver | null = null
let searchTimeout: ReturnType<typeof setTimeout> | null = null

const categoryOptions = computed(() => [
  { value: '', label: 'Всі категорії' },
  ...categoryStore.categories.map(cat => ({ value: cat.id, label: cat.name })),
])

function buildFilters(): ProductFilters {
  const filters: ProductFilters = { all: true }
  if (selectedCategoryId.value) filters.categoryId = selectedCategoryId.value
  if (search.value.trim()) filters.search = search.value.trim()
  return filters
}

async function reload(): Promise<void> {
  await productStore.fetchAll(buildFilters())
}

const loading = ref(true)
const loadingMore = ref(false)
const showSkeleton = useSmoothLoading(() => loading.value)

// Перше завантаження і зміна фільтра — зі скелетоном; після видалення список оновлюється на місці
async function load(): Promise<void> {
  loading.value = true
  try {
    await reload()
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (!categoryStore.categories.length) categoryStore.fetchAll(true)
  load()
})

watch(selectedCategoryId, () => {
  load()
})

watch(search, () => {
  if (searchTimeout) clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    load()
  }, 300)
})

async function deleteProduct(productId: string): Promise<void> {
  if (!await confirmDelete('Товар буде видалено назавжди.')) return
  await productStore.remove(productId)
  fetchCounts()
  await reload()
}

async function loadMore(): Promise<void> {
  if (productStore.isLoading || !productStore.hasMore) return
  loadingMore.value = true
  try {
    await productStore.fetchMore(buildFilters())
  } finally {
    loadingMore.value = false
  }
}

function setupIntersectionObserver(): void {
  if (!loadMoreTrigger.value) return

  intersectionObserver = new IntersectionObserver(
      async (entries: IntersectionObserverEntry[]) => {
        const targetEntry = entries[0]
        if (!targetEntry?.isIntersecting) return
        await loadMore()
      },
      {
        root: null,
        rootMargin: '300px 0px',
        threshold: 0,
      },
  )

  intersectionObserver.observe(loadMoreTrigger.value)
}

watch(loadMoreTrigger, () => {
  if (intersectionObserver) {
    intersectionObserver.disconnect()
    intersectionObserver = null
  }
  setupIntersectionObserver()
})

onMounted(() => {
  setupIntersectionObserver()
})

onBeforeUnmount(() => {
  if (searchTimeout) clearTimeout(searchTimeout)
  if (intersectionObserver) {
    intersectionObserver.disconnect()
    intersectionObserver = null
  }
})
</script>

<template>
  <div class="admin-list">
    <div class="admin-list__header">
      <h1 class="admin-list__title">Товари</h1>
      <NuxtLink to="/admin/products/create">
        <BButton>+ Додати</BButton>
      </NuxtLink>
    </div>

    <div class="admin-list__toolbar">
      <BInput v-model="search" placeholder="Пошук товару..." />
      <BSelect v-model="selectedCategoryId" :options="categoryOptions" />
    </div>

    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead>
        <tr>
          <th>Назва</th>
          <th>Категорія</th>
          <th>Варіанти</th>
          <th>Фото</th>
          <th>Статус</th>
          <th></th>
        </tr>
        </thead>
        <tbody>
        <AdminSkeleton v-if="showSkeleton" variant="rows" :cols="['title', 'bar', 'bar', 'bar', 'badge', 'actions']" />
        <tr v-else-if="!productStore.products.length">
          <td colspan="6" class="admin-table__empty">Товарів немає</td>
        </tr>
        <template v-else>
        <tr v-for="product in productStore.products" :key="product.id">
          <td class="admin-table__bold">{{ product.title }}</td>
          <td>{{ product.category?.name || '—' }}</td>
          <td>{{ product._count?.variants || product.variants?.length || 0 }}</td>
          <td>{{ product._count?.images || product.images?.length || 0 }}</td>
          <td>
            <span class="admin-badge" :class="product.isActive ? 'admin-badge--green' : 'admin-badge--gray'">
              {{ product.isActive ? 'Активний' : 'Вимкнений' }}
            </span>
          </td>
          <td class="admin-table__actions">
            <NuxtLink :to="`/admin/products/${product.id}`" class="admin-action">
              <BIcon name="pencil" size="sm" />
            </NuxtLink>
            <button class="admin-action admin-action--delete" @click="deleteProduct(product.id)">
              <BIcon name="trash" size="sm" />
            </button>
          </td>
        </tr>
        </template>
        <AdminSkeleton v-if="loadingMore" variant="rows" :count="3" :cols="['title', 'bar', 'bar', 'bar', 'badge', 'actions']" />
        </tbody>
      </table>
    </div>

    <div class="admin-cards">
      <AdminSkeleton v-if="showSkeleton" variant="cards" :count="4" />
      <div v-else-if="!productStore.products.length" class="admin-cards__empty">Товарів немає</div>
      <template v-else>
      <div
          v-for="product in productStore.products"
          :key="product.id"
          class="admin-card"
      >
        <NuxtLink :to="`/admin/products/${product.id}`" class="admin-card__link">
          <div class="admin-card__header">
            <span class="admin-card__name">{{ product.title }}</span>
            <span class="admin-badge" :class="product.isActive ? 'admin-badge--green' : 'admin-badge--gray'">
              {{ product.isActive ? 'Активний' : 'Вимкнений' }}
            </span>
          </div>
          <div class="admin-card__body">
            <div class="admin-card__row">
              <span class="admin-card__label">Категорія</span>
              <span class="admin-card__value">{{ product.category?.name || '—' }}</span>
            </div>
            <div class="admin-card__row">
              <span class="admin-card__label">Варіанти</span>
              <span class="admin-card__value">{{ product._count?.variants || product.variants?.length || 0 }}</span>
            </div>
            <div class="admin-card__row">
              <span class="admin-card__label">Фото</span>
              <span class="admin-card__value">{{ product._count?.images || product.images?.length || 0 }}</span>
            </div>
          </div>
        </NuxtLink>
        <div class="admin-card__footer">
          <NuxtLink :to="`/admin/products/${product.id}`" class="admin-action">
            <BIcon name="pencil" size="sm" />
          </NuxtLink>
          <button class="admin-action admin-action--delete" @click="deleteProduct(product.id)">
            <BIcon name="trash" size="sm" />
          </button>
        </div>
      </div>
      </template>
      <AdminSkeleton v-if="loadingMore" variant="cards" :count="2" />
    </div>

    <div v-if="!showSkeleton" ref="loadMoreTrigger" class="admin-list__load-more-trigger" />
  </div>
</template>

<style scoped>
.admin-list__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  gap: 12px;
}

.admin-list__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.admin-list__toolbar {
  display: grid;
  grid-template-columns: minmax(0, 320px) minmax(0, 240px);
  gap: 12px;
  margin-bottom: 16px;
}

.admin-action--delete {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;
  transition: color 0.15s;
}

.admin-action--delete:hover {
  color: var(--error, #dc3545);
}

.admin-cards {
  display: none;
}

.admin-list__load-more-trigger {
  width: 100%;
  height: 1px;
}

@media (max-width: 768px) {
  .admin-list__title {
    font-size: 20px;
  }

  .admin-list__toolbar {
    grid-template-columns: 1fr;
  }

  .admin-table-wrap {
    display: none;
  }

  .admin-cards {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .admin-cards__empty {
    padding: 32px 16px;
    text-align: center;
    color: var(--text-secondary);
    font-size: 14px;
  }

  .admin-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    transition: border-color 0.15s;
  }

  .admin-card__link {
    display: block;
    text-decoration: none;
    color: inherit;
  }

  .admin-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    gap: 8px;
  }

  .admin-card__name {
    font-weight: 600;
    font-size: 15px;
    color: var(--text-primary);
  }

  .admin-card__body {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .admin-card__row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
  }

  .admin-card__label {
    color: var(--text-secondary);
  }

  .admin-card__value {
    color: var(--text-primary);
    font-weight: 500;
  }

  .admin-card__footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    padding-top: 12px;
    margin-top: 12px;
    border-top: 1px solid var(--border);
    color: var(--text-muted);
  }
}
</style>