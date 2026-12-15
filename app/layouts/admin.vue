<script setup lang="ts">
import BIconLogo from '~/assets/icon/b-icon-logo.vue'
import { useAuthStore } from '~/modules/auth/AuthStore'
import { useAdminCounts } from '~/modules/admin/composables/useAdminCounts'
import { ROUTES } from '~/modules/common/constants/routes'

const route = useRoute()
const authStore = useAuthStore()
const { theme, toggleTheme } = useTheme()
const { counts, fetchCounts } = useAdminCounts()

authStore.init()
// токен адміна є лише в браузері
onMounted(fetchCounts)

type NavItem = {
  icon: string
  label: string
  to: string
  count?: keyof typeof counts.value
}

const navItems: NavItem[] = [
  { icon: 'chart-bar', label: 'Дашборд', to: '/admin' },
  { icon: 'rectangle-group', label: 'Категорії', to: ROUTES.ADMIN.CATEGORIES, count: 'categories' },
  { icon: 'cube', label: 'Товари', to: ROUTES.ADMIN.PRODUCTS, count: 'products' },
  { icon: 'photo', label: 'Роботи', to: ROUTES.ADMIN.PORTFOLIOS, count: 'portfolios' },
  { icon: 'sparkles', label: 'Слайдер', to: ROUTES.ADMIN.HERO_SLIDES, count: 'heroSlides' },
  { icon: 'inbox', label: 'Заявки', to: ROUTES.ADMIN.LEADS, count: 'leads' },
  { icon: 'cog-6-tooth', label: 'Налаштування', to: ROUTES.ADMIN.SETTINGS },
]

const pageTitle = computed(() => navItems.find(item => isActive(item.to))?.label)

// Палітра й компоненти адмінки — у admin.css під body.admin-ui (модалки телепортуються в body)
useHead({ bodyAttrs: { class: 'admin-ui' } })

// Як у CRM: згорнуте меню розкривається при наведенні поверх контенту, без зсуву сторінки.
// Стан у cookie, щоб сервер одразу віддав потрібну ширину
const isMini = useCookie<boolean>('admin-menu-mini', { default: () => false, maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
const isHovered = ref(false)
const isExpanded = computed(() => !isMini.value || isHovered.value)
const isMobileMenu = ref(false)

function isActive(to: string) {
  if (to === '/admin') return route.path === '/admin'
  return route.path.startsWith(to)
}

function logout() {
  authStore.logout()
}

function closeMobileMenu() {
  isMobileMenu.value = false
}

watch(() => route.path, () => {
  closeMobileMenu()
  fetchCounts()
})
</script>

<template>
  <div class="admin" :class="{ 'admin--mini': isMini, 'admin--collapsed': !isExpanded }">
    <Transition name="admin-overlay">
      <div v-if="isMobileMenu" class="admin__overlay" @click="closeMobileMenu" />
    </Transition>

    <div class="admin__rail">
    <aside
        class="admin__sidebar glass"
        :class="{ 'admin__sidebar--open': isMobileMenu, 'admin__sidebar--over': isMini && isHovered }"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
        @focusin="isHovered = true"
        @focusout="isHovered = false"
    >
      <div class="admin__brand">
        <NuxtLink to="/admin" class="admin__brand-link" aria-label="Дашборд">
          <span class="admin__logo"><BIconLogo class="admin__logo-img" /></span>
          <span class="admin__brand-text">
            <span class="admin__brand-name">ART Monolit</span>
            <span class="admin__brand-sub">Адмінка сайту</span>
          </span>
        </NuxtLink>
        <button
            type="button"
            class="admin__collapse"
            :aria-label="isMini ? 'Закріпити меню' : 'Згорнути меню'"
            @click="isMini = !isMini"
        >
          <BIcon :name="isMini ? 'chevron-right' : 'chevron-left'" size="sm" />
        </button>
        <button type="button" class="admin__close-mobile" aria-label="Закрити меню" @click="closeMobileMenu">
          <BIcon name="x-mark" size="sm" />
        </button>
      </div>

      <nav class="admin__nav" aria-label="Розділи">
        <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="admin__nav-item"
            :class="{ 'admin__nav-item--active': isActive(item.to) }"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            :title="isExpanded ? undefined : item.label"
        >
          <BIcon :name="item.icon" size="sm" />
          <span class="admin__nav-label">{{ item.label }}</span>
          <span v-if="item.count && counts[item.count]" class="admin__nav-count">{{ counts[item.count] }}</span>
        </NuxtLink>
      </nav>

      <button type="button" class="admin__logout" title="Вийти" @click="logout">
        <BIcon name="arrow-right-on-rectangle" size="sm" />
        <span class="admin__nav-label">Вийти</span>
      </button>
    </aside>
    </div>

    <div class="admin__content">
      <header class="admin__header glass">
        <button type="button" class="admin__burger" aria-label="Відкрити меню" @click="isMobileMenu = true">
          <BIcon name="bars-3" size="sm" />
        </button>
        <span class="admin__header-title">{{ pageTitle }}</span>
        <button
            type="button"
            class="admin__theme"
            :aria-label="theme === 'dark' ? 'Світла тема' : 'Темна тема'"
            :title="theme === 'dark' ? 'Світла тема' : 'Темна тема'"
            @click="toggleTheme"
        >
          <ClientOnly><BIcon :name="theme === 'dark' ? 'sun' : 'moon'" size="sm" /></ClientOnly>
        </button>
      </header>

      <main class="admin__main glass">
        <slot />
      </main>
    </div>

    <BConfirm />
    <BToast />
  </div>
</template>

<style scoped>
.admin {
  --icon-scale: 1.25;
  --sidebar-width: 272px;
  display: flex;
  gap: 16px;
  min-height: 100vh;
  padding: 16px;
}

.admin__rail {
  position: sticky;
  top: 16px;
  z-index: 40;
  flex-shrink: 0;
  width: var(--sidebar-width);
  height: calc(100vh - 32px);
  transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.admin--mini .admin__rail,
.admin--collapsed .admin__sidebar {
  width: 84px;
}

.admin__sidebar {
  position: absolute;
  inset: 0 auto 0 0;
  display: flex;
  flex-direction: column;
  width: var(--sidebar-width);
  overflow: hidden;
  border-radius: 22px;
  transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s;
}

/* розкрите поверх контенту: щільніше скло, щоб текст під меню не заважав */
.admin__sidebar--over {
  background: var(--glass-panel);
}

.admin__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid var(--border);
}

.admin__brand-link {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 12px;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}

.admin__logo {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 44px;
  height: 44px;
  background: #000;
  border-radius: 12px;
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1);
}

.admin__logo-img {
  width: 34px;
  height: auto;
}

.admin__brand-text {
  min-width: 0;
  line-height: 1.25;
  white-space: nowrap;
}

.admin__brand-name {
  display: block;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.admin__brand-sub {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
}

.admin__collapse,
.admin__close-mobile,
.admin__burger,
.admin__theme {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  color: var(--text-muted);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 50%;
  cursor: pointer;
  transition: color 0.15s;
}

.admin__collapse:hover,
.admin__close-mobile:hover,
.admin__burger:hover,
.admin__theme:hover {
  color: var(--text-primary);
}

.admin__close-mobile,
.admin__burger {
  display: none;
}

.admin--collapsed .admin__brand {
  justify-content: center;
}

.admin--collapsed .admin__brand-link {
  flex: none;
}

.admin--collapsed .admin__collapse,
.admin--collapsed .admin__brand-text,
.admin--collapsed .admin__nav-label,
.admin--collapsed .admin__nav-count {
  display: none;
}

.admin__nav {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  overflow-y: auto;
}

.admin__nav-item,
.admin__logout {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  flex-shrink: 0;
  padding: 0 14px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--text-secondary);
  text-decoration: none;
  background: none;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.admin--collapsed .admin__nav-item,
.admin--collapsed .admin__logout {
  justify-content: center;
}

.admin__nav-item:hover,
.admin__nav-item--active {
  color: var(--text-primary);
  background: var(--bg-secondary);
}

.admin__nav-item--active::before {
  content: "";
  position: absolute;
  top: 50%;
  left: -12px;
  width: 4px;
  height: 28px;
  background: var(--text-primary);
  border-radius: 0 4px 4px 0;
  transform: translateY(-50%);
}

.admin__nav-count {
  min-width: 24px;
  margin-left: auto;
  padding: 2px 7px;
  font-size: 11px;
  font-weight: 600;
  text-align: center;
  color: var(--text-primary);
  background: var(--bg-secondary);
  border-radius: 11px;
}

.admin__logout {
  margin: 12px;
}

.admin__logout:hover {
  color: var(--error);
  background: color-mix(in srgb, var(--error) 10%, transparent);
}

.admin__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.admin__header {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 68px;
  flex-shrink: 0;
  padding: 0 24px;
  border-radius: 22px;
}

.admin__header-title {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.admin__theme {
  width: 36px;
  height: 36px;
  margin-left: auto;
}

.admin__main {
  position: relative;
  flex: 1;
  min-width: 0;
  padding: 24px;
  border-radius: 22px;
}

.admin__overlay {
  display: none;
}

@media (max-width: 1024px) {
  .admin {
    padding: 12px;
  }

  .admin__overlay {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 199;
    background: var(--overlay);
  }

  .admin__rail {
    display: contents;
  }

  .admin .admin__sidebar {
    position: fixed;
    inset: 0 auto auto 0;
    z-index: 200;
    width: 288px;
    height: 100dvh;
    background: color-mix(in srgb, var(--popover) 88%, transparent);
    border-radius: 0 22px 22px 0;
    visibility: hidden;
    transform: translateX(-100%);
    transition: transform 0.25s ease, visibility 0.25s;
  }

  .admin .admin__sidebar--open {
    visibility: visible;
    transform: none;
  }

  .admin .admin__collapse {
    display: none;
  }

  .admin__close-mobile,
  .admin__burger {
    display: grid;
  }

  .admin--collapsed .admin__brand {
    justify-content: flex-start;
  }

  .admin--collapsed .admin__brand-link {
    flex: 1;
  }

  .admin--collapsed .admin__brand-text,
  .admin--collapsed .admin__nav-label,
  .admin--collapsed .admin__nav-count {
    display: block;
  }

  .admin--collapsed .admin__nav-item,
  .admin--collapsed .admin__logout {
    justify-content: flex-start;
  }

  .admin__header {
    padding: 0 16px;
  }

  .admin__main {
    padding: 16px;
  }
}

.admin-overlay-enter-active,
.admin-overlay-leave-active {
  transition: opacity 0.25s ease;
}

.admin-overlay-enter-from,
.admin-overlay-leave-to {
  opacity: 0;
}
</style>
