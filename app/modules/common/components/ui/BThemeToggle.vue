<script setup lang="ts">
const { toggleTheme } = useTheme()
</script>

<template>
  <div class="theme-switcher" @click="toggleTheme">
    <div class="theme-switcher__track">
      <BIcon class="theme-switcher__icon theme-switcher__icon--moon" name="moon" size="xs" />
      <BIcon class="theme-switcher__icon theme-switcher__icon--sun" name="sun" size="xs" />
      <div class="theme-switcher__thumb" />
    </div>
  </div>
</template>

<style scoped>
.theme-switcher {
  cursor: pointer;
  user-select: none;
}

.theme-switcher__track {
  position: relative;
  width: 48px;
  height: 26px;
  border-radius: 13px;
  background: var(--bg-input);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  transition: all 0.3s;
}

/* стан — з класу на <html>: він правильний ще до гідрації */
:global(.theme-light .theme-switcher__track) {
  background: var(--gold);
  border-color: var(--gold);
}

.theme-switcher__icon {
  position: absolute;
  z-index: 1;
}

.theme-switcher__icon--moon {
  left: 7px;
  color: var(--gold);
}

.theme-switcher__icon--sun {
  right: 7px;
  color: var(--text-muted);
}

.theme-switcher__thumb {
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  left: 3px;
  transition: transform 0.3s;
}

:global(.theme-light .theme-switcher__thumb) {
  transform: translateX(22px);
}
</style>
