<script setup lang="ts">
import BIconLogo from '~/assets/icon/b-icon-logo.vue'
import { ROUTES } from '~/modules/common/constants/routes'
import { useContacts } from '~/modules/common/composables/useContacts'

interface NavChildItem {
  label: string
  to: string
}

interface NavItem {
  label: string
  to: string
  children?: NavChildItem[]
}

const props = defineProps<{
  nav: NavItem[]
}>()

const route = useRoute()
const siteContacts = useContacts()

const isMobileOpen = ref(false)
const openDropdown = ref<string | null>(null)

const activeStates = computed(() => {
  const path = route.path
  return props.nav.map((item) => {
    if (path === item.to) return true
    if (item.children?.some(child => path === child.to || path.startsWith(child.to + '/'))) return true
    if (item.to !== '/' && path.startsWith(item.to)) return true
    return false
  })
})

const childActiveStates = computed(() => {
  const path = route.path
  const map: Record<string, boolean> = {}
  for (const item of props.nav) {
    if (!item.children) continue
    for (const child of item.children) {
      map[child.to] = path === child.to || path.startsWith(child.to + '/')
    }
  }
  return map
})

function toggleDropdown(label: string) {
  openDropdown.value = openDropdown.value === label ? null : label
}
</script>

<template>
  <header class="header glass glass--dense glass--bar">
    <div class="header__inner">
      <NuxtLink :to="ROUTES.HOME" class="header__brand">
        <BIconLogo class="header__logo" />
        <span class="header__title">ART MONOLIT</span>
      </NuxtLink>

      <nav class="header__nav">
        <template v-for="(item, index) in props.nav" :key="item.label">
          <div v-if="item.children" class="header__dropdown">
            <button
                type="button"
                class="header__link"
                :class="{ 'header__link--active': activeStates[index] }"
                @click="toggleDropdown(item.label)"
            >
              {{ item.label }}
              <BIcon class="header__chevron" name="chevron-down" size="inherit" />
            </button>
            <Transition name="dropdown">
              <div v-if="openDropdown === item.label" class="header__dropdown-menu">
                <NuxtLink
                    v-for="child in item.children"
                    :key="child.to"
                    :to="child.to"
                    class="header__dropdown-item"
                    :class="{ 'header__dropdown-item--active': childActiveStates[child.to] }"
                    @click="openDropdown = null"
                >
                  {{ child.label }}
                </NuxtLink>
              </div>
            </Transition>
          </div>

          <NuxtLink
              v-else
              :to="item.to"
              class="header__link"
              :class="{ 'header__link--active': activeStates[index] }"
          >
            {{ item.label }}
          </NuxtLink>
        </template>
      </nav>

      <HeaderSearch />

      <a :href="siteContacts.PHONE_1_HREF" class="header__phone">
        <BIcon class="header__phone-icon" name="phone" size="inherit" />
        {{ siteContacts.PHONE_1 }}
      </a>

      <div class="header__actions">
        <slot name="actions" />
      </div>

      <div class="header__actions-mobile">
        <slot name="actionsMobile" />
      </div>

      <button type="button" class="header__burger" @click="isMobileOpen = !isMobileOpen">
        <BIcon v-if="!isMobileOpen" class="header__burger-icon" name="bars-3" size="inherit" />
        <BIcon v-else class="header__burger-icon" name="x-mark" size="inherit" />
      </button>
    </div>

    <Transition name="mobile-menu">
      <div v-if="isMobileOpen" class="header__mobile">
        <template v-for="(item, index) in props.nav" :key="item.label">
          <NuxtLink
              :to="item.to"
              class="header__mobile-link"
              :class="{ 'header__mobile-link--active': activeStates[index] }"
              @click="isMobileOpen = false"
          >
            {{ item.label }}
          </NuxtLink>

          <template v-if="item.children">
            <NuxtLink
                v-for="child in item.children"
                :key="child.to"
                :to="child.to"
                class="header__mobile-link header__mobile-link--sub"
                :class="{ 'header__mobile-link--active': childActiveStates[child.to] }"
                @click="isMobileOpen = false"
            >
              {{ child.label }}
            </NuxtLink>
          </template>
        </template>

        <a :href="siteContacts.PHONE_1_HREF" class="header__mobile-link header__mobile-phone" @click="isMobileOpen = false">
          {{ siteContacts.PHONE_1 }}
        </a>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-width: 0 0 1px;
}

.header__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  gap: 32px;
}

.header__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.header__logo {
  height: 32px;
  width: auto;
}

.header__title {
  font-size: 16px;
  font-weight: 700;
  color: var(--gold);
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
  justify-content: center;
}

.header__link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
  font-family: inherit;
  white-space: nowrap;
}

.header__link:hover {
  color: var(--gold);
}

.header__link--active {
  color: var(--gold);
}

.header__link--active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 14px;
  right: 14px;
  height: 2px;
  background: var(--gold);
  border-radius: 1px;
}

.header__chevron {
  width: 12px;
  height: 12px;
}

.header__dropdown {
  position: relative;
}

.header__dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 200px;
  background: var(--popover);
  border: 1px solid var(--border);
  border-radius: 2px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  padding: 4px 0;
  margin-top: 4px;
}

.header__dropdown-item {
  display: block;
  padding: 10px 16px;
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.15s;
}

.header__dropdown-item:hover {
  color: var(--gold);
  background: var(--bg-secondary);
}

.header__dropdown-item--active {
  color: var(--gold);
  background: var(--bg-secondary);
}

.header__phone {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s;
}

.header__phone:hover {
  color: var(--gold);
}

.header__phone-icon {
  width: 18px;
  height: 18px;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header__actions-mobile {
  display: none;
  align-items: center;
  gap: 12px;
}

.header__burger {
  display: none;
  background: none;
  border: none;
  color: var(--text-primary);
  cursor: pointer;
  padding: 4px;
}

.header__burger-icon {
  width: 24px;
  height: 24px;
}

.header__mobile {
  display: none;
  flex-direction: column;
  padding: 8px 24px 24px;
  border-top: 1px solid var(--border);
}

.header__mobile-link {
  display: block;
  padding: 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid var(--border);
  transition: color 0.2s;
}

.header__mobile-link:hover {
  color: var(--gold);
}

.header__mobile-link--active {
  color: var(--gold);
  border-left: 3px solid var(--gold);
  padding-left: 12px;
  margin-left: -12px;
}

.header__mobile-link--sub {
  padding-left: 20px;
  font-weight: 400;
  font-size: 13px;
}

.header__mobile-link--sub.header__mobile-link--active {
  padding-left: 32px;
}

.header__mobile-phone {
  color: var(--gold);
  font-weight: 700;
  margin-top: 8px;
  border-bottom: none;
}

@media (max-width: 768px) {
  .header__nav { display: none; }
  .header__phone { display: none; }
  .header__actions { display: none; }
  .header__actions-mobile { display: flex; margin-left: auto; }
  .header__burger { display: flex; }
  .header__mobile { display: flex; }

  /* усі елементи мають вміщатися в екран телефона, бургер не повинен виходити за край */
  .header__inner { padding: 0 16px; gap: 8px; }
  .header__brand { flex-shrink: 1; min-width: 0; }
  .header__title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .header__actions-mobile { gap: 4px; }
}

@media (max-width: 480px) {
  .header__title { font-size: 14px; letter-spacing: 0.1em; }
}

@media (max-width: 400px) {
  .header__inner { gap: 4px; }
  .header__title { font-size: 13px; letter-spacing: 0.06em; }
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s, transform 0.15s;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}
</style>