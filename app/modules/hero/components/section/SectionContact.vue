<script setup lang="ts">
import { useContacts } from '~/modules/common/composables/useContacts'

const siteContacts = useContacts()

const scheduleFormatted = computed(() => siteContacts.value.SCHEDULE
    .filter(item => item.time !== 'Вихідний')
    .map(item => `${item.day}: ${item.time}`)
    .join(', '))
</script>

<template>
  <section class="contact">
    <div class="contact__inner">
      <div class="contact__info">
        <h2 class="contact__heading">
          <span class="contact__accent">З</span>в'яжіться з нами
        </h2>
        <p class="contact__desc">
          Залиште заявку і ми зв'яжемося з вами протягом 30 хвилин у робочий час.
          Допоможемо підібрати матеріал, розмір та дизайн.
        </p>

        <div class="contact__details">
          <div class="contact__detail">
            <BIcon class="contact__icon" name="phone" size="inherit" />
            <div>
              <span class="contact__detail-label">Телефон</span>
              <a :href="siteContacts.PHONE_1_HREF" class="contact__detail-value">{{ siteContacts.PHONE_1 }}</a>
            </div>
          </div>
          <div v-if="siteContacts.EMAIL" class="contact__detail">
            <BIcon class="contact__icon" name="email" size="inherit" />
            <div>
              <span class="contact__detail-label">Email</span>
              <a :href="siteContacts.EMAIL_HREF" class="contact__detail-value">{{ siteContacts.EMAIL }}</a>
            </div>
          </div>
          <div class="contact__detail">
            <BIcon class="contact__icon" name="clock" size="inherit" />
            <div>
              <span class="contact__detail-label">Графік роботи</span>
              <span class="contact__detail-value">{{ scheduleFormatted }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="contact__form glass">
        <BLeadForm source="contact_page" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: 80px 0;
  background: var(--bg-secondary);
}

.contact__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

.contact__heading {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
}

.contact__accent {
  color: var(--gold);
  font-size: 40px;
}

.contact__desc {
  margin: 16px 0 0;
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.7;
}

.contact__details {
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.contact__detail {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.contact__icon {
  width: 20px;
  height: 20px;
  color: var(--gold);
  flex-shrink: 0;
}

.contact__detail-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  margin-bottom: 2px;
}

.contact__detail-value {
  font-size: 14px;
  color: var(--text-primary);
  text-decoration: none;
}

a.contact__detail-value:hover {
  color: var(--gold);
}

.contact__form {
  position: relative;
  border-radius: 16px;
  padding: 32px;
}

@media (max-width: 768px) {
  .contact {
    padding: 48px 0;
  }

  .contact__inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .contact__heading {
    font-size: 24px;
  }

  .contact__form {
    padding: 24px;
  }
}
</style>