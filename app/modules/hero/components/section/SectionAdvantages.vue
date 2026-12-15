<script setup lang="ts">
const advantages = [
  {
    icon: 'building',
    title: 'Власне виробництво',
    desc: 'Повний цикл виробництва на сучасному обладнанні',
  },
  {
    icon: 'shield-check',
    title: 'Гарантія 25 років',
    desc: 'Впевненість у якості на довгі роки',
  },
  {
    icon: 'truck',
    title: 'Доставка та встановлення',
    desc: 'Організуємо доставку та монтаж під ключ',
  },
  {
    icon: 'palette',
    title: 'Індивідуальний дизайн',
    desc: 'Розробка унікальних проєктів за вашими побажаннями',
  },
]
</script>

<template>
  <section class="advantages">
    <div class="advantages__inner">
      <div v-for="item in advantages" :key="item.title" class="advantages__item">
        <div class="advantages__icon">
          <BIcon :name="item.icon" size="inherit" />
        </div>
        <h3 class="advantages__title">{{ item.title }}</h3>
        <p class="advantages__desc">{{ item.desc }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.advantages {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
}

.advantages__inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px 24px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}

.advantages__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
}

.advantages__icon {
  width: 48px;
  height: 48px;
  color: var(--gold);
}

.advantages__icon svg {
  width: 100%;
  height: 100%;
}

.advantages__title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.advantages__desc {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.5;
}

@media (max-width: 768px) {
  .advantages__inner {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    padding: 32px 24px;
  }
}

@media (max-width: 480px) {
  .advantages__inner {
    grid-template-columns: 1fr;
  }
}
</style>