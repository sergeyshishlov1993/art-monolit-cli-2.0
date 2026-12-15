<script setup lang="ts">
import { STATUS_OPTIONS, STATUS_LABELS, sourceLabel, type LeadStatus } from '~/modules/lead/constants'
import { useLeadFormat } from '~/modules/lead/composables/useLeadFormat'
import { useToast } from '~/modules/common/composables/useToast'
import type { LeadResponse } from '~/modules/lead/types'
import { useCurrentStore } from '~/modules/common/composables/useCurrentStore'

const props = defineProps<{
  lead: LeadResponse | null
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'update': [payload: { name: string; phone: string; email: string | null; message: string | null; status: string; adminComment?: string }]
  'delete': []
}>()

const { formatDate, formatNumber, buildProductUrl } = useLeadFormat()
const toast = useToast()
const { stores } = useCurrentStore()
const city = computed(() => stores.value.find(store => store.id === props.lead?.city)?.city || props.lead?.city)
const campaignFields = ['utmSource', 'utmMedium', 'utmCampaign', 'utmContent'] as const
const campaignLabels = ['UTM source', 'UTM medium', 'UTM campaign', 'UTM content']

const editName = ref('')
const editPhone = ref('')
const editEmail = ref('')
const editMessage = ref('')
const editComment = ref('')
const editStatus = ref('')
const isEditing = ref(false)

const productUrl = computed(() => {
  if (!props.lead?.product?.category?.slug) return null
  return buildProductUrl(props.lead.product.category.slug, props.lead.product.slug)
})

const activeStatusOptions = computed(() =>
    STATUS_OPTIONS.filter(option => option.value !== '') as { value: LeadStatus; label: string }[]
)

function fillForm() {
  if (!props.lead) return
  editName.value = props.lead.name
  editPhone.value = props.lead.phone
  editEmail.value = props.lead.email || ''
  editMessage.value = props.lead.message || ''
  editComment.value = props.lead.adminComment || ''
  editStatus.value = props.lead.status
}

function resetState() {
  fillForm()
  isEditing.value = false
}

function close() {
  emit('update:modelValue', false)
}

function startEdit() {
  isEditing.value = true
}

function cancelEdit() {
  fillForm()
  isEditing.value = false
}

function buildPayload() {
  return {
    name: editName.value,
    phone: editPhone.value,
    email: editEmail.value || null,
    message: editMessage.value || null,
    status: editStatus.value,
    adminComment: editComment.value || undefined,
  }
}

function emitUpdate() {
  emit('update', buildPayload())
  toast.success('Збережено')
}

function save() {
  emitUpdate()
  isEditing.value = false
}

function setStatus(status: string) {
  editStatus.value = status
  emitUpdate()
  close()
}

function saveComment() {
  if (editComment.value === (props.lead?.adminComment || '')) return
  emitUpdate()
}

function callPhone() {
  if (!props.lead) return
  window.open(`tel:${props.lead.phone}`)
}

watch(() => props.lead, resetState, { immediate: true })

watch(() => props.modelValue, (isOpen) => {
  if (isOpen) resetState()
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="modelValue && lead" class="drawer-overlay" @click.self="close">
        <div class="drawer glass glass--panel">
          <div class="drawer__header">
            <div class="drawer__header-left">
              <span class="drawer__number">{{ formatNumber(lead.number) }}</span>
              <span v-if="!isEditing" class="drawer__name">{{ lead.name }}</span>
            </div>
            <div class="drawer__header-actions">
              <button v-if="!isEditing" type="button" class="drawer__icon-btn" @click="startEdit">
                <BIcon name="pencil" size="inherit" class="drawer__icon drawer__icon--sm" />
              </button>
              <button type="button" class="drawer__icon-btn" @click="close">
                <BIcon name="x-mark" size="inherit" class="drawer__icon drawer__icon--md" />
              </button>
            </div>
          </div>

          <div class="drawer__body">
            <div class="drawer__section">
              <button type="button" class="drawer__call" @click="callPhone">
                <BIcon name="phone" size="inherit" class="drawer__icon drawer__icon--sm" />
                <span>{{ lead.phone }}</span>
              </button>
            </div>

            <div v-if="isEditing" class="drawer__section">
              <h3 class="drawer__section-title">Редагування</h3>
              <div class="drawer__form">
                <BInput v-model="editName" label="Ім'я" />
                <BInput v-model="editPhone" label="Телефон" phone />
                <BInput v-model="editEmail" label="Email" />
                <BTextarea v-model="editMessage" label="Повідомлення" :rows="2" />
              </div>
            </div>

            <div v-else class="drawer__section">
              <h3 class="drawer__section-title">Інформація</h3>
              <div class="drawer__field">
                <span class="drawer__label">Email</span>
                <span class="drawer__value">{{ lead.email || '—' }}</span>
              </div>
              <div class="drawer__field">
                <span class="drawer__label">Повідомлення</span>
                <span class="drawer__value">{{ lead.message || '—' }}</span>
              </div>
              <div class="drawer__field">
                <span class="drawer__label">Товар</span>
                <span class="drawer__value">
                  <a
                      v-if="lead.product && productUrl"
                      :href="productUrl"
                      target="_blank"
                      class="drawer__product-link"
                  >
                    {{ lead.product.title }}
                    <BIcon name="arrow-top-right-on-square" size="inherit" class="drawer__icon drawer__icon--xs" />
                  </a>
                  <template v-else>—</template>
                </span>
              </div>
              <div class="drawer__field">
                <span class="drawer__label">Джерело</span>
                <span class="drawer__value">{{ sourceLabel(lead.source) }}</span>
              </div>
              <div v-if="city" class="drawer__field">
                <span class="drawer__label">Місто</span>
                <span class="drawer__value">{{ city }}</span>
              </div>
              <template v-for="(field, index) in campaignFields" :key="field">
                <div v-if="lead[field]" class="drawer__field">
                  <span class="drawer__label">{{ campaignLabels[index] }}</span>
                  <span class="drawer__value">{{ lead[field] }}</span>
                </div>
              </template>
              <div v-if="lead.entryPath" class="drawer__field">
                <span class="drawer__label">Сторінка входу</span>
                <span class="drawer__value">{{ lead.entryPath }}</span>
              </div>
              <div class="drawer__field">
                <span class="drawer__label">Піксель</span>
                <span class="drawer__value drawer__value--mono">{{ lead.pixel || '—' }}</span>
              </div>
              <div class="drawer__field">
                <span class="drawer__label">Створено</span>
                <span class="drawer__value">{{ formatDate(lead.createdAt) }}</span>
              </div>
              <div class="drawer__field">
                <span class="drawer__label">Оновлено</span>
                <span class="drawer__value">{{ formatDate(lead.updatedAt) }}</span>
              </div>
            </div>

            <div class="drawer__section">
              <h3 class="drawer__section-title">Статус</h3>
              <div class="drawer__status-grid">
                <button
                    v-for="option in activeStatusOptions"
                    :key="option.value"
                    type="button"
                    class="drawer__status-btn"
                    :class="[
                    `drawer__status-btn--${STATUS_LABELS[option.value].variant}`,
                    { 'drawer__status-btn--active': editStatus === option.value }
                  ]"
                    @click="setStatus(option.value)"
                >
                  {{ STATUS_LABELS[option.value].label }}
                </button>
              </div>
            </div>

            <div class="drawer__section">
              <h3 class="drawer__section-title">Коментар</h3>
              <BTextarea
                  v-model="editComment"
                  placeholder="Нотатки..."
                  :rows="3"
                  @blur="saveComment"
              />
            </div>
          </div>

          <div class="drawer__footer">
            <div class="drawer__footer-main">
              <template v-if="isEditing">
                <button type="button" class="drawer__cancel-btn" @click="cancelEdit">
                  Скасувати
                </button>
                <BButton class="drawer__save-btn" @click="save">Зберегти</BButton>
              </template>
              <template v-else>
                <BButton block @click="save">Зберегти</BButton>
              </template>
            </div>

            <button type="button" class="drawer__delete-btn" @click="emit('delete')">
              <BIcon name="trash" size="inherit" class="drawer__icon drawer__icon--sm" />
              Видалити заявку
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: var(--backdrop);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
}

.drawer {
  width: 440px;
  max-width: 100%;
  margin: 12px;
  border-radius: 24px;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.drawer__header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.drawer__header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.drawer__number {
  font-family: monospace;
  font-size: 14px;
  font-weight: 700;
  color: var(--gold);
  flex-shrink: 0;
}

.drawer__name {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.drawer__icon {
  flex-shrink: 0;
}

.drawer__icon--xs {
  width: 14px;
  height: 14px;
}

.drawer__icon--sm {
  width: 18px;
  height: 18px;
}

.drawer__icon--md {
  width: 22px;
  height: 22px;
}

.drawer__icon-btn {
  all: unset;
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, color 0.15s;
}

.drawer__icon-btn:hover {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.drawer__section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.drawer__section-title {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

.drawer__call {
  all: unset;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  color: var(--gold);
  transition: border-color 0.15s;
}

.drawer__call:hover {
  border-color: var(--border-hover);
}

.drawer__form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.drawer__field {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 6px 0;
  border-bottom: 1px solid var(--border);
}

.drawer__field:last-of-type {
  border-bottom: none;
}

.drawer__label {
  font-size: 12px;
  color: var(--text-muted);
  flex-shrink: 0;
}

.drawer__value {
  font-size: 13px;
  color: var(--text-primary);
  text-align: right;
  word-break: break-word;
}

.drawer__value--mono {
  font-family: monospace;
  font-size: 12px;
  color: var(--text-muted);
}

.drawer__product-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--gold);
  text-decoration: none;
  transition: color 0.15s;
}

.drawer__product-link:hover {
  color: var(--gold-hover);
  text-decoration: underline;
}

.drawer__status-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.drawer__status-btn {
  all: unset;
  cursor: pointer;
  text-align: center;
  padding: 10px;
  font-size: 13px;
  font-weight: 600;
  border-radius: 8px;
  border: 2px solid transparent;
  transition: all 0.15s;
}

.drawer__status-btn--blue {
  background: color-mix(in srgb, var(--info) 16%, transparent);
  color: var(--info);
}

.drawer__status-btn--blue.drawer__status-btn--active {
  border-color: var(--info);
  background: var(--info);
  color: var(--popover);
}

.drawer__status-btn--yellow {
  background: color-mix(in srgb, var(--warning) 16%, transparent);
  color: var(--warning);
}

.drawer__status-btn--yellow.drawer__status-btn--active {
  border-color: var(--warning);
  background: var(--warning);
  color: var(--popover);
}

.drawer__status-btn--green {
  background: color-mix(in srgb, var(--success) 16%, transparent);
  color: var(--success);
}

.drawer__status-btn--green.drawer__status-btn--active {
  border-color: var(--success);
  background: var(--success);
  color: var(--popover);
}

.drawer__status-btn--red {
  background: color-mix(in srgb, var(--error) 16%, transparent);
  color: var(--error);
}

.drawer__status-btn--red.drawer__status-btn--active {
  border-color: var(--error);
  background: var(--error);
  color: var(--popover);
}

.drawer__status-btn:hover {
  opacity: 0.85;
}

.drawer__footer {
  padding: 16px 24px 20px;
  border-top: 1px solid var(--border);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.drawer__footer-main {
  display: flex;
  gap: 8px;
}

.drawer__save-btn {
  flex: 1;
}

.drawer__cancel-btn {
  all: unset;
  cursor: pointer;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-muted);
  border: 1px solid var(--border);
  border-radius: 8px;
  transition: background 0.15s, color 0.15s;
}

.drawer__cancel-btn:hover {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.drawer__delete-btn {
  all: unset;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--error);
  background: color-mix(in srgb, var(--error) 6%, transparent);
  border: 1px solid color-mix(in srgb, var(--error) 15%, transparent);
  border-radius: 8px;
  transition: background 0.15s, border-color 0.15s;
  box-sizing: border-box;
}

.drawer__delete-btn:hover {
  background: color-mix(in srgb, var(--error) 12%, transparent);
  border-color: color-mix(in srgb, var(--error) 30%, transparent);
}

.drawer-enter-active .drawer,
.drawer-leave-active .drawer {
  transition: transform 0.25s ease;
}

.drawer-enter-active,
.drawer-leave-active {
  transition: background-color 0.25s ease;
}

/* opacity на підкладці вимкнула б розмиття скла на час анімації */
.drawer-enter-from,
.drawer-leave-to {
  background-color: transparent;
}

.drawer-enter-from .drawer,
.drawer-leave-to .drawer {
  transform: translateX(calc(100% + 12px));
}

@media (max-width: 768px) {
  .drawer {
    width: 100%;
    margin: 8px;
  }

  .drawer__header {
    padding: 16px 18px;
  }

  .drawer__body {
    padding: 18px;
  }

  .drawer__footer {
    padding: 14px 18px 18px;
  }

  .drawer__field {
    flex-direction: column;
    gap: 2px;
  }

  .drawer__value {
    text-align: left;
  }
}
</style>
