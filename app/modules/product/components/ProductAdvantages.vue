<script setup lang="ts">
const props = defineProps<{
  visible: boolean
}>()

const advantages = [
  {
    icon: 'shield-check',
    title: 'Гарантія якості',
    text: 'Надаємо гарантію на всі вироби від 25 років',
  },
  {
    icon: 'truck',
    title: 'Безкоштовна доставка',
    text: 'Доставляємо по всій Україні службою Delivery',
  },
  {
    icon: 'palette',
    title: 'Індивідуальний проєкт',
    text: 'Розробимо унікальний дизайн під ваші побажання',
  },
  {
    icon: 'clock',
    title: 'Виготовлення від 25 днів',
    text: 'Дотримуємось термінів без затримок',
  },
]
</script>

<template>
  <section
      class="advantages"
      :class="{ 'advantages--visible': visible }"
  >
    <h2 class="advantages__title">Чому обирають нас</h2>
    <div class="advantages__grid">
      <div
          v-for="(item, index) in advantages"
          :key="item.title"
          class="advantages__item"
          :style="{ '--delay': index * 0.1 + 's' }"
      >
        <div class="advantages__icon">
          <BIcon :name="item.icon" size="inherit" />
        </div>
        <h4 class="advantages__item-title">{{ item.title }}</h4>
        <p class="advantages__item-text">{{ item.text }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.advantages {
  margin-top: 100px;
  padding-top: 60px;
  border-top: 1px solid var(--border);
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.advantages--visible {
  opacity: 1;
  transform: translateY(0);
}

.advantages__title {
  text-align: center;
  font-size: 28px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  margin: 0 0 48px;
}

.advantages__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
}

.advantages__item {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.5s ease var(--delay), transform 0.5s ease var(--delay);
}

.advantages--visible .advantages__item {
  opacity: 1;
  transform: translateY(0);
}

.advantages__icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--gold) 0%, #b8962e 100%);
  box-shadow: 0 8px 32px color-mix(in srgb, var(--gold) 30%, transparent);
}

.advantages__icon svg {
  width: 36px;
  height: 36px;
  color: white;
}

.advantages__item-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.advantages__item-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-muted);
}

@media (max-width: 1024px) {
  .advantages {
    margin-top: 50px;
  }

  .advantages__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }
}

@media (max-width: 600px) {
  .advantages__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .advantages__title {
    font-size: 22px;
  }
}
</style>