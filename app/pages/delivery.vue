<script setup lang="ts">


definePageMeta({ layout: 'default' })

useSeoMeta({
  title: 'Доставка — ART MONOLIT',
  description: 'Доставка пам\'ятників по всій Україні. Безкоштовно при відправці поштою — службою Delivery',
})

const deliveryFeatures = [
  {
    icon: 'truck',
    title: 'Безкоштовно поштою',
    description: 'Доставка пам\'ятника безкоштовна лише при відправці поштою — службою Delivery',
  },
  {
    icon: 'check-circle',
    title: 'Надійне пакування',
    description: 'Кожен виріб ретельно пакується для максимального захисту під час транспортування',
  },
  {
    icon: 'clock',
    title: 'Швидкі терміни',
    description: 'Доставка протягом 3-7 робочих днів залежно від регіону',
  },
  {
    icon: 'map-pin',
    title: 'По всій Україні',
    description: 'Доставляємо у будь-який населений пункт України без винятків',
  },
]

const deliverySteps = [
  { number: '01', title: 'Оформлення замовлення', description: 'Ви залишаєте заявку на сайті або телефонуєте нам' },
  { number: '02', title: 'Виготовлення', description: 'Ми виготовляємо пам\'ятник за вашим замовленням' },
  { number: '03', title: 'Пакування', description: 'Ретельно пакуємо виріб для безпечного транспортування' },
  { number: '04', title: 'Відправка', description: 'Передаємо замовлення службі доставки Delivery' },
  { number: '05', title: 'Отримання', description: 'Ви отримуєте пам\'ятник у відділенні або за адресою' },
]

const faqItems = [
  {
    question: 'Чи дійсно доставка безкоштовна?',
    answer: 'Безкоштовною є лише відправка поштою — службою Delivery, по всій території України. У цьому випадку ви не сплачуєте за транспортування.',
  },
  {
    question: 'Як довго чекати на доставку?',
    answer: 'Термін доставки залежить від вашого регіону та становить від 3 до 7 робочих днів після відправки. Ви отримаєте ТТН для відстеження замовлення.',
  },
  {
    question: 'Чи можна отримати на відділення?',
    answer: 'Так, ви можете обрати зручне відділення Delivery у вашому місті. Також доступна адресна доставка.',
  },
  {
    question: 'Що робити, якщо виріб пошкоджено?',
    answer: 'При отриманні обов\'язково огляньте пакування. У разі виявлення пошкоджень — зафіксуйте це з представником служби доставки та зв\'яжіться з нами. Ми вирішимо питання.',
  },
]

const openFaqIndex = ref<number | null>(null)
const inquiryOpen = ref(false)

function toggleFaq(index: number) {
  openFaqIndex.value = openFaqIndex.value === index ? null : index
}

function closeInquiry() {
  inquiryOpen.value = false
}
</script>

<template>
  <div class="delivery-page">
    <BBreadcrumbs :items="[{ label: 'Доставка' }]" />

    <div class="delivery-page__header">
      <h1 class="delivery-page__title">
        <span class="delivery-page__accent">Д</span>оставка
      </h1>
      <p class="delivery-page__sub">Доставка пам'ятників по всій Україні. Безкоштовно при відправці поштою</p>
    </div>

    <div class="delivery-hero">
      <div class="delivery-hero__content">
        <div class="delivery-hero__badge">Безкоштовно поштою</div>
        <h2 class="delivery-hero__title">Доставка службою Delivery</h2>
        <p class="delivery-hero__text">
          При відправці пам'ятника поштою ми беремо на себе всі витрати на доставку.
          Ваше замовлення буде надійно запаковане та доставлене у будь-який куточок України.
        </p>
        <BButton variant="primary" size="lg" @click="inquiryOpen = true">
          Замовити з доставкою
        </BButton>
      </div>
      <div class="delivery-hero__visual">
        <img
            src="/delivery.webp"
            alt="Доставка пам'ятників"
            class="delivery-hero__image"
        />
      </div>
    </div>

    <div class="delivery-features">
      <h2 class="delivery-section__title">Переваги доставки</h2>
      <div class="delivery-features__grid">
        <div v-for="feature in deliveryFeatures" :key="feature.title" class="delivery-feature">
          <div class="delivery-feature__icon">
            <BIcon :name="feature.icon" size="inherit" />
          </div>
          <h3 class="delivery-feature__title">{{ feature.title }}</h3>
          <p class="delivery-feature__desc">{{ feature.description }}</p>
        </div>
      </div>
    </div>

    <div class="delivery-steps">
      <h2 class="delivery-section__title">Як відбувається доставка</h2>
      <div class="delivery-steps__list">
        <div v-for="step in deliverySteps" :key="step.number" class="delivery-step">
          <div class="delivery-step__number">{{ step.number }}</div>
          <div class="delivery-step__content">
            <h3 class="delivery-step__title">{{ step.title }}</h3>
            <p class="delivery-step__desc">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="delivery-faq">
      <h2 class="delivery-section__title">Часті запитання</h2>
      <div class="delivery-faq__list">
        <div
            v-for="(item, index) in faqItems"
            :key="item.question"
            class="delivery-faq__item"
            :class="{ 'delivery-faq__item--open': openFaqIndex === index }"
        >
          <button class="delivery-faq__question" @click="toggleFaq(index)">
            {{ item.question }}
            <BIcon class="delivery-faq__chevron" name="chevron-down" size="inherit" />
          </button>
          <div class="delivery-faq__answer-wrapper">
            <p class="delivery-faq__answer">{{ item.answer }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="delivery-cta glass">
      <div class="delivery-cta__content">
        <h2 class="delivery-cta__title">Готові замовити?</h2>
        <p class="delivery-cta__text">Залиште заявку і ми зв'яжемося з вами для уточнення деталей доставки</p>
      </div>
      <BButton variant="primary" size="lg" @click="inquiryOpen = true">
        Залишити заявку
      </BButton>
    </div>

    <BModal v-model="inquiryOpen" title="Замовити з доставкою">
      <BLeadForm source="delivery_page_modal" @success="closeInquiry" />
    </BModal>
  </div>
</template>

<style scoped>
.delivery-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 40px 24px 80px;
}

.delivery-page__header {
  margin-bottom: 40px;
}

.delivery-page__title {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
}

.delivery-page__accent {
  color: var(--gold);
  font-size: 40px;
}

.delivery-page__sub {
  margin: 8px 0 0;
  font-size: 15px;
  color: var(--text-muted);
}

.delivery-hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
  padding: 48px;
  background: linear-gradient(135deg, var(--bg-card) 0%, var(--bg-secondary) 100%);
  border: 1px solid var(--border);
  border-radius: 16px;
  margin-bottom: 64px;
}

.delivery-hero__badge {
  display: inline-block;
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--bg-primary);
  background: var(--gold);
  border-radius: 100px;
  margin-bottom: 16px;
}

.delivery-hero__title {
  margin: 0 0 16px;
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
}

.delivery-hero__text {
  margin: 0 0 24px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-secondary);
}

.delivery-hero__visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

.delivery-hero__image {
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 12px;
  object-fit: cover;
}

.delivery-section__title {
  margin: 0 0 32px;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

.delivery-features {
  margin-bottom: 64px;
}

.delivery-features__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.delivery-feature {
  padding: 24px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  transition: border-color 0.2s;
}

.delivery-feature:hover {
  border-color: var(--gold);
}

.delivery-feature__icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-secondary);
  border-radius: 12px;
  margin-bottom: 16px;
}

.delivery-feature__icon svg {
  width: 24px;
  height: 24px;
  color: var(--gold);
}

.delivery-feature__title {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
}

.delivery-feature__desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-muted);
}

.delivery-steps {
  margin-bottom: 64px;
}

.delivery-steps__list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.delivery-step {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 24px 0;
  border-bottom: 1px solid var(--border);
}

.delivery-step:last-child {
  border-bottom: none;
}

.delivery-step__number {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: var(--gold);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 50%;
}

.delivery-step__title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.delivery-step__desc {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
}

.delivery-faq {
  margin-bottom: 64px;
}

.delivery-faq__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.delivery-faq__item {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  transition: border-color 0.3s;
}

.delivery-faq__item--open {
  border-color: var(--gold);
}

.delivery-faq__question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s;
}

.delivery-faq__question:hover {
  color: var(--gold);
}

.delivery-faq__chevron {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--text-muted);
  transition: transform 0.3s ease;
}

.delivery-faq__item--open .delivery-faq__chevron {
  transform: rotate(180deg);
  color: var(--gold);
}

.delivery-faq__answer-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.delivery-faq__item--open .delivery-faq__answer-wrapper {
  grid-template-rows: 1fr;
}

.delivery-faq__answer {
  margin: 0;
  padding: 0 24px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-secondary);
  overflow: hidden;
}

.delivery-faq__item--open .delivery-faq__answer {
  padding-bottom: 20px;
}

.delivery-cta {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 32px 40px;
  border-radius: 16px;
}

.delivery-cta__title {
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.delivery-cta__text {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
}

@media (max-width: 1024px) {
  .delivery-features__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .delivery-page__title {
    font-size: 24px;
  }

  .delivery-page__accent {
    font-size: 30px;
  }

  .delivery-hero {
    grid-template-columns: 1fr;
    padding: 32px 24px;
    text-align: center;
  }

  .delivery-hero__visual {
    order: -1;
  }

  .delivery-hero__image {
    max-width: 280px;
  }

  .delivery-features__grid {
    grid-template-columns: 1fr;
  }

  .delivery-step {
    gap: 16px;
  }

  .delivery-step__number {
    width: 40px;
    height: 40px;
    font-size: 12px;
  }

  .delivery-cta {
    flex-direction: column;
    text-align: center;
    padding: 24px;
  }

  .delivery-faq__question {
    padding: 16px 20px;
    font-size: 14px;
  }

  .delivery-faq__answer {
    padding: 0 20px;
  }

  .delivery-faq__item--open .delivery-faq__answer {
    padding-bottom: 16px;
  }
}
</style>