<script setup lang="ts">
import { useSmoothLoading } from '~/modules/common/composables/useSmoothLoading'
import { useConfirm } from '~/modules/common/composables/useConfirm'
import { computed, onMounted, ref, watch } from 'vue'
import { refDebounced } from '@vueuse/core'
import { useLeadApi } from '~/modules/lead/LeadApi'
import { useLeadFormat } from '~/modules/lead/composables/useLeadFormat'
import { useLeadStore } from '~/modules/lead/LeadStore'
import { STATUS_OPTIONS, SOURCE_OPTIONS, sourceLabel } from '~/modules/lead/constants'
import { useAdminCounts } from '~/modules/admin/composables/useAdminCounts'
import { useCurrentStore } from '~/modules/common/composables/useCurrentStore'
import AdminSkeleton from '~/modules/admin/components/AdminSkeleton.vue'
import LeadDrawer from '~/modules/lead/components/LeadDrawer.vue'
import type { LeadResponse, LeadStatus } from '~/modules/lead/types'

const { confirmDelete } = useConfirm()

definePageMeta({ layout: 'admin' })

type LeadUpdatePayload = {
  name: string
  phone: string
  email: string | null
  message: string | null
  status: string
  adminComment?: string
}

const leadStore = useLeadStore()

const statusFilter = ref<string>('')
const sourceFilter = ref<string>('')
const search = ref<string>('')
const debouncedSearch = refDebounced(search, 400)
const isExporting = ref<boolean>(false)
const drawerOpen = ref<boolean>(false)
const loading = ref<boolean>(true)
const savingId = ref<string | null>(null)
// Є рядки — вони лишаються на місці під смужкою прогресу; немає — скелетон
const showSkeleton = useSmoothLoading(() => loading.value && !leadStore.leads.length)

const { fetchCounts } = useAdminCounts()
const { formatDate, formatNumber } = useLeadFormat()
const { stores } = useCurrentStore()
const toast = useToast()

const statusFilterOptions = STATUS_OPTIONS.map(option => (option.value ? { ...option } : { value: '', label: 'Усі статуси' }))
const sourceFilterOptions = SOURCE_OPTIONS.map(option => ({ ...option }))
const statusOptions = [
  { value: 'NEW', label: 'Нова' },
  { value: 'IN_PROGRESS', label: 'В роботі' },
  { value: 'DONE', label: 'Виконана' },
  { value: 'CANCELED', label: 'Скасована' },
]
const STATUS_COLORS: Record<LeadStatus, string> = {
  NEW: 'var(--info)',
  IN_PROGRESS: 'var(--warning)',
  DONE: 'var(--success)',
  CANCELED: 'var(--error)',
}

const cityLabel = (id?: string | null) => stores.value.find(store => store.id === id)?.city || id || '—'

const pages = computed<number[]>(() => {
  const start = Math.max(1, Math.min(leadStore.page - 2, leadStore.totalPages - 4))
  return Array.from({ length: Math.min(5, leadStore.totalPages) }, (_, index) => start + index)
})
const rangeLabel = computed(() => {
  const from = (leadStore.page - 1) * leadStore.limit + 1
  return `${from}–${from + leadStore.leads.length - 1} із ${leadStore.total}`
})

async function fetchLeads(page = 1): Promise<void> {
  loading.value = true
  try {

    await leadStore.fetchAll({
      status: statusFilter.value || undefined,
      source: sourceFilter.value || undefined,
      search: debouncedSearch.value || undefined,
      page,
      limit: 20,
    })
  } catch {
    toast.error('Не вдалося завантажити заявки')
  } finally {
    loading.value = false
  }
}

async function removeLead(id: string): Promise<void> {
  if (!await confirmDelete('Заявку буде видалено назавжди.')) return
  await leadStore.remove(id)
  drawerOpen.value = false
  fetchCounts()
  // остання заявка на сторінці — показуємо попередню
  await fetchLeads(leadStore.leads.length ? leadStore.page : Math.max(1, leadStore.page - 1))
}

// Статус і коментар змінюються прямо в рядку
async function saveLead(id: string, payload: { status?: LeadStatus; adminComment?: string }): Promise<void> {
  savingId.value = id
  try {
    await leadStore.update(id, payload)
  } catch {
    toast.error('Не вдалося зберегти заявку')
  } finally {
    savingId.value = null
  }
}

function openDetail(lead: LeadResponse): void {
  leadStore.selectedLead = lead
  drawerOpen.value = true
}

async function updateLead(payload: LeadUpdatePayload): Promise<void> {
  if (!leadStore.selectedLead) {
    return
  }

  await leadStore.update(leadStore.selectedLead.id, {
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    message: payload.message,
    status: payload.status as LeadStatus,
    adminComment: payload.adminComment,
  })
}

function csvCell(value: string | null | undefined): string {
  const text = (value ?? '').replace(/"/g, '""')
  // захист від формул у Excel (=, +, -, @)
  return /^[=+\-@]/.test(text) ? `"'${text}"` : `"${text}"`
}

async function exportCsv(): Promise<void> {
  isExporting.value = true

  try {
    const response = await useLeadApi().findAll({
      status: statusFilter.value || undefined,
      source: sourceFilter.value || undefined,
      search: debouncedSearch.value || undefined,
      page: 1,
      limit: 10000,
    })

    const header = ['№', 'Ім\'я', 'Телефон', 'Email', 'Статус', 'Джерело', 'Товар', 'Повідомлення', 'Дата']
    const rows = response.items.map((lead: LeadResponse) => [
      formatNumber(lead.number),
      lead.name,
      lead.phone,
      lead.email,
      lead.status,
      lead.source,
      lead.product?.title,
      lead.message,
      formatDate(lead.createdAt),
    ].map(csvCell).join(','))

    const blob = new Blob(['\uFEFF' + [header.map(csvCell).join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  } finally {
    isExporting.value = false
  }
}

watch([statusFilter, sourceFilter, debouncedSearch], () => fetchLeads())

leadStore.resetList()
onMounted(() => fetchLeads())
</script>

<template>
  <div class="leads">
    <div class="leads__header">
      <h1 class="leads__title">Заявки</h1>
      <span class="leads__total">Всього: <b>{{ leadStore.total }}</b></span>
      <BButton class="leads__export" variant="outline" size="sm" :loading="isExporting" @click="exportCsv">
        Експорт CSV
      </BButton>
    </div>

    <div class="leads__toolbar">
      <BInput v-model="search" placeholder="Пошук: ім'я, телефон, email" />
      <BSelect v-model="statusFilter" :options="statusFilterOptions" />
      <BSelect v-model="sourceFilter" :options="sourceFilterOptions" />
    </div>

    <div class="leads__table" :aria-busy="loading">
      <span v-if="loading && !showSkeleton" class="leads__progress" />
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
          <tr>
            <th>№</th>
            <th>Коли</th>
            <th>Клієнт</th>
            <th>Запит</th>
            <th>Статус</th>
            <th>Коментар</th>
            <th>Місто</th>
            <th>Джерело</th>
            <th>Реклама</th>
            <th>Сторінка входу</th>
            <th>Піксель</th>
            <th />
          </tr>
          </thead>
          <tbody>
          <AdminSkeleton
              v-if="showSkeleton"
              variant="rows"
              :cols="['bar', 'bar', 'title', 'title', 'badge', 'bar', 'bar', 'bar', 'title', 'bar', 'bar', 'actions']"
          />
          <tr v-else-if="!leadStore.leads.length">
            <td colspan="12" class="admin-table__empty">Заявок немає</td>
          </tr>
          <template v-else>
            <tr
                v-for="lead in leadStore.leads"
                :key="lead.id"
                class="admin-table__row--clickable"
                @click="openDetail(lead)"
            >
              <td>
                <button type="button" class="leads__number" :aria-label="`Відкрити заявку ${formatNumber(lead.number)}`">
                  {{ formatNumber(lead.number) }}
                </button>
              </td>
              <td class="leads__nowrap">{{ formatDate(lead.createdAt) }}</td>
              <td>
                <div class="leads__stack leads__client">
                  <span class="leads__main">{{ lead.name }}</span>
                  <a :href="`tel:${lead.phone}`" class="leads__sub leads__nowrap" @click.stop>{{ lead.phone }}</a>
                  <a v-if="lead.email" :href="`mailto:${lead.email}`" class="leads__sub" @click.stop>{{ lead.email }}</a>
                </div>
              </td>
              <td>
                <div class="leads__request">
                  <span v-if="lead.product" class="leads__thumb">
                    <img
                        v-if="lead.product.images?.[0]"
                        :src="lead.product.images[0].url"
                        :alt="lead.product.title"
                        loading="lazy"
                    >
                    <BIcon v-else name="photo" size="sm" />
                  </span>
                  <div class="leads__stack">
                    <NuxtLink
                        v-if="lead.product?.category"
                        :to="`/catalog/${lead.product.category.slug}/${lead.product.slug}`"
                        target="_blank"
                        class="leads__main"
                        @click.stop
                    >{{ lead.product.title }}</NuxtLink>
                    <span v-if="lead.message" class="leads__sub leads__message" :title="lead.message">{{ lead.message }}</span>
                    <span v-if="!lead.product && !lead.message">—</span>
                  </div>
                </div>
              </td>
              <td @click.stop>
                <BSelect
                    class="leads__status"
                    :style="{ '--pill': STATUS_COLORS[lead.status] }"
                    :model-value="lead.status"
                    :options="statusOptions"
                    :disabled="savingId === lead.id"
                    floating
                    @update:model-value="saveLead(lead.id, { status: $event as LeadStatus })"
                />
              </td>
              <td @click.stop>
                <input
                    class="leads__comment"
                    :value="lead.adminComment ?? ''"
                    placeholder="Коментар"
                    aria-label="Коментар до заявки"
                    @change="saveLead(lead.id, { adminComment: ($event.target as HTMLInputElement).value })"
                >
              </td>
              <td class="leads__nowrap">{{ cityLabel(lead.city) }}</td>
              <td class="leads__nowrap">{{ sourceLabel(lead.source) }}</td>
              <td>
                <div class="leads__stack leads__ads">
                  <span>{{ [lead.utmSource, lead.utmCampaign].filter(Boolean).join(' / ') || '—' }}</span>
                  <span v-if="lead.utmMedium || lead.utmContent" class="leads__sub">
                    {{ [lead.utmMedium, lead.utmContent].filter(Boolean).join(' / ') }}
                  </span>
                </div>
              </td>
              <td><span class="leads__path" :title="lead.entryPath ?? undefined">{{ lead.entryPath || '—' }}</span></td>
              <td><span class="leads__path" :title="lead.pixel ?? undefined">{{ lead.pixel || '—' }}</span></td>
              <td @click.stop>
                <button type="button" class="admin-action admin-action--danger" aria-label="Видалити заявку" @click="removeLead(lead.id)">
                  <BIcon name="trash" size="sm" />
                </button>
              </td>
            </tr>
          </template>
          </tbody>
        </table>
      </div>
    </div>

    <nav v-if="leadStore.leads.length" class="leads__pagination" aria-label="Сторінки заявок">
      <span>{{ rangeLabel }}</span>
      <div v-if="leadStore.totalPages > 1" class="leads__pages">
        <button type="button" class="leads__page" aria-label="Попередня" :disabled="loading || leadStore.page === 1" @click="fetchLeads(leadStore.page - 1)">
          <BIcon name="chevron-left" size="sm" />
        </button>
        <button
            v-for="number in pages"
            :key="number"
            type="button"
            class="leads__page"
            :class="{ 'leads__page--active': number === leadStore.page }"
            :aria-current="number === leadStore.page ? 'page' : undefined"
            :disabled="loading"
            @click="fetchLeads(number)"
        >{{ number }}</button>
        <button type="button" class="leads__page" aria-label="Наступна" :disabled="loading || leadStore.page >= leadStore.totalPages" @click="fetchLeads(leadStore.page + 1)">
          <BIcon name="chevron-right" size="sm" />
        </button>
      </div>
    </nav>

    <LeadDrawer
        v-model="drawerOpen"
        :lead="leadStore.selectedLead"
        @update="updateLead"
        @delete="leadStore.selectedLead && removeLead(leadStore.selectedLead.id)"
    />
  </div>
</template>

<style scoped>
.leads__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.leads__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.leads__total {
  padding: 4px 12px;
  font-size: 13px;
  color: var(--text-muted);
  background: var(--bg-secondary);
  border-radius: 100px;
}

.leads__total b {
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.leads__export {
  margin-left: auto;
}

.leads__toolbar {
  display: grid;
  grid-template-columns: minmax(0, 320px) minmax(0, 180px) minmax(0, 200px);
  gap: 12px;
  margin-bottom: 16px;
}

.leads__table {
  position: relative;
}

.leads__progress {
  position: absolute;
  inset: 0 0 auto;
  z-index: 1;
  height: 2px;
  overflow: hidden;
  border-radius: 2px;
}

.leads__progress::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 40%;
  background: var(--text-primary);
  animation: leads-progress 1s ease-in-out infinite;
}

@keyframes leads-progress {
  from { transform: translateX(-100%); }
  to { transform: translateX(250%); }
}

.leads__nowrap {
  white-space: nowrap;
}

.leads__number {
  padding: 0;
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;
}

.leads__stack {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.leads__main {
  font-weight: 500;
  color: var(--text-primary);
}

.leads__sub {
  font-size: 12px;
  color: var(--text-muted);
}

a.leads__main:hover,
a.leads__sub:hover {
  text-decoration: underline;
}

.leads__request {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 240px;
}

.leads__thumb {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  height: 40px;
  overflow: hidden;
  color: var(--text-muted);
  background: var(--bg-secondary);
  border-radius: 8px;
}

.leads__thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.leads__message {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.leads__status {
  width: 144px;
}

/* Статус підсвічений кольором, як у CRM */
.leads__status :deep(.b-select__trigger.b-select__trigger) {
  padding-block: 7px;
  font-size: 13px;
  font-weight: 600;
  color: color-mix(in srgb, var(--pill) 80%, var(--text-primary));
  background: color-mix(in srgb, var(--pill) 16%, transparent);
  border-color: color-mix(in srgb, var(--pill) 35%, transparent);
}

.leads__comment {
  width: 180px;
  padding: 8px 12px;
  font: inherit;
  color: var(--text-primary);
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: var(--radius-control, 2px);
}

.leads__comment::placeholder {
  color: var(--text-muted);
}

.leads__table th {
  white-space: nowrap;
}

.leads__client {
  min-width: 140px;
}

.leads__ads {
  width: 180px;
}

.leads__path {
  display: block;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.leads__pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  font-size: 13px;
  color: var(--text-muted);
}

.leads__pages {
  display: flex;
  gap: 4px;
}

.leads__page {
  display: grid;
  place-items: center;
  min-width: 34px;
  height: 34px;
  font: inherit;
  color: var(--text-secondary);
  background: none;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}

.leads__page:hover:not(:disabled),
.leads__page--active {
  color: var(--text-primary);
  background: var(--bg-secondary);
}

.leads__page:disabled:not(.leads__page--active) {
  cursor: default;
  opacity: 0.4;
}

@media (max-width: 768px) {
  .leads__title {
    font-size: 20px;
  }

  .leads__toolbar {
    grid-template-columns: 1fr 1fr;
  }

  .leads__toolbar > :first-child {
    grid-column: 1 / -1;
  }
}
</style>
