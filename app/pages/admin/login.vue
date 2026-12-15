<script setup lang="ts">
import { useAuthStore } from '~/modules/auth/AuthStore'
import { ROUTES } from '~/modules/common/constants/routes'

definePageMeta({ layout: false })
useHead({ bodyAttrs: { class: 'admin-ui' } })

const authStore = useAuthStore()
authStore.init()

if (authStore.isAuthenticated) {
  await navigateTo(ROUTES.ADMIN.ROOT)
}

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true

  try {
    await authStore.login(email.value, password.value)
    navigateTo(ROUTES.ADMIN.ROOT)
  } catch {
    error.value = 'Невірний email або пароль'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login">
    <form class="login__form glass" @submit.prevent="handleLogin">
      <h1 class="login__title">ART Monolit</h1>
      <p class="login__sub">Вхід в адмін-панель</p>

      <div v-if="error" class="login__error">{{ error }}</div>

      <BInput v-model="email" label="Email" type="email" placeholder="admin@artmonolit.com" required />

      <div class="login__password">
        <BInput
            v-model="password"
            label="Пароль"
            :type="showPassword ? 'text' : 'password'"
            placeholder="••••••••"
            required
        />
        <button
            type="button"
            class="login__toggle"
            :aria-label="showPassword ? 'Сховати пароль' : 'Показати пароль'"
            @click="showPassword = !showPassword"
        >
          <BIcon v-if="showPassword" name="eye-slash" size="md" />
          <BIcon v-else name="eye" size="md" />
        </button>
      </div>

      <BButton type="submit" :disabled="loading" block>
        {{ loading ? 'Вхід...' : 'Увійти' }}
      </BButton>
    </form>
  </div>
</template>

<style scoped>
.login {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.login__form {
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 32px;
  position: relative;
  border-radius: 24px;
}

.login__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  text-align: center;
}

.login__sub {
  margin: 0 0 8px;
  font-size: 13px;
  color: var(--text-muted);
  text-align: center;
}

.login__error {
  padding: 10px 14px;
  font-size: 13px;
  color: var(--error);
  background: color-mix(in srgb, var(--error) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--error) 20%, transparent);
  border-radius: 10px;
}

.login__password {
  position: relative;
}

.login__toggle {
  position: absolute;
  right: 12px;
  top: 32px;
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  color: var(--text-muted);
  transition: color 0.15s;
}

.login__toggle:hover {
  color: var(--text-primary);
}
</style>