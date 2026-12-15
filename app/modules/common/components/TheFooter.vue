<script setup lang="ts">
import BIconLogo from '~/assets/icon/b-icon-logo.vue'
import { ROUTES } from '~/modules/common/constants/routes'
import { useContacts } from '~/modules/common/composables/useContacts'
import { useCategoryStore } from '~/modules/category/CategoryStore'

const categoryStore = useCategoryStore()
const siteContacts = useContacts()

const catalogLinks = computed(() =>
    categoryStore.categories.map(cat => ({
      label: cat.name,
      to: ROUTES.CATALOG_CATEGORY(cat.slug),
    }))
)

const companyLinks = [
  { label: 'Про нас', to: ROUTES.ABOUT },
  { label: 'Наші роботи', to: ROUTES.PORTFOLIO },
  { label: 'Доставка', to: ROUTES.DELIVERY },
  { label: 'Контакти', to: ROUTES.CONTACTS },
]

const { current: currentStore } = useCurrentStore()

const contactItems = computed(() => [
  ...(currentStore.value.address ? [{ icon: 'location', text: currentStore.value.address }] : []),
  { icon: 'phone', text: siteContacts.value.PHONE_1, href: siteContacts.value.PHONE_1_HREF },
  ...(siteContacts.value.PHONE_2 ? [{ icon: 'phone', text: siteContacts.value.PHONE_2, href: siteContacts.value.PHONE_2_HREF }] : []),
  ...(siteContacts.value.EMAIL ? [{ icon: 'email', text: siteContacts.value.EMAIL, href: siteContacts.value.EMAIL_HREF }] : []),
])

const copyright = `© ${new Date().getFullYear()} Art Monolit. Усі права захищені.`
</script>

<template>
  <footer class="footer">
    <div class="footer__main">
      <div class="footer__inner">
        <div class="footer__brand">
          <NuxtLink :to="ROUTES.HOME" class="footer__brand-link">
            <BIconLogo class="footer__logo" />
            <span class="footer__title">ART MONOLIT</span>
          </NuxtLink>
          <p class="footer__desc">Виробництво виробів з натурального каменю</p>
          <div class="footer__socials">
            <a
                v-for="social in siteContacts.SOCIALS"
                :key="social.name"
                :href="social.href"
                target="_blank"
                rel="noopener"
                class="footer__social"
                :title="social.name"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" :fill="social.color" aria-hidden="true">
                <path :d="social.icon" />
              </svg>
            </a>
          </div>
        </div>

        <div v-if="catalogLinks.length > 0" class="footer__column">
          <h4 class="footer__column-title">
            <span class="footer__column-first">К</span>аталог
          </h4>
          <div class="footer__links">
            <NuxtLink
                v-for="link in catalogLinks"
                :key="link.to"
                :to="link.to"
                class="footer__link"
            >
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>

        <div class="footer__column">
          <h4 class="footer__column-title">
            <span class="footer__column-first">К</span>омпанія
          </h4>
          <div class="footer__links">
            <NuxtLink
                v-for="link in companyLinks"
                :key="link.to"
                :to="link.to"
                class="footer__link"
            >
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>

        <div class="footer__column">
          <h4 class="footer__column-title">
            <span class="footer__column-first">К</span>онтакти
          </h4>
          <div class="footer__contacts">
            <div v-for="(contact, index) in contactItems" :key="index" class="footer__contact">
              <BIcon class="footer__contact-icon" :name="contact.icon" size="inherit" />
              <a v-if="contact.href" :href="contact.href" class="footer__contact-text">{{ contact.text }}</a>
              <span v-else class="footer__contact-text">{{ contact.text }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer__bottom">
      <div class="footer__bottom-inner">
        <span class="footer__copyright">{{ copyright }}</span>
        <slot name="bottom" />
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border);
  margin-top: auto;
}

.footer__main {
  padding: 48px 0;
}

.footer__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  gap: 40px;
  justify-content: space-between;
}

.footer__brand {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 0 0 280px;
}

.footer__brand-link {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.footer__logo {
  height: 32px;
  width: auto;
}

.footer__title {
  font-size: 18px;
  font-weight: 700;
  color: var(--gold);
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.footer__desc {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.6;
}

.footer__socials {
  display: flex;
  gap: 8px;
}

.footer__social {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.2s;
}

.footer__social:hover {
  border-color: var(--gold);
  transform: scale(1.1);
}

.footer__column {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 0 1 auto;
  min-width: 160px;
}

.footer__column-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.footer__column-first {
  color: var(--gold);
  font-size: 20px;
  font-weight: 700;
}

.footer__links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer__link {
  font-size: 14px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.2s;
}

.footer__link:hover {
  color: var(--gold);
}

.footer__contacts {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer__contact {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.footer__contact-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  color: var(--gold);
}

.footer__contact-text {
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: none;
  line-height: 1.5;
}

a.footer__contact-text:hover {
  color: var(--gold);
}

.footer__bottom {
  border-top: 1px solid var(--border);
  padding: 20px 0;
}

.footer__bottom-inner {
  max-width: 1280px;
  margin: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.footer__copyright {
  font-size: 12px;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .footer__inner {
    flex-direction: column;
    gap: 32px;
  }

  .footer__brand {
    flex: none;
  }
}
</style>