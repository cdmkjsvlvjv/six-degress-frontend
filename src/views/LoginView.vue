<template>
  <main class="login-page">
    <form class="login-card" @submit.prevent="submit">
      <h1>Six Degrees 登录</h1>
      <p class="subtitle">使用后端账号登录</p>

      <label>
        用户名
        <input
          v-model.trim="form.username"
          name="username"
          autocomplete="username"
          maxlength="50"
          required
        />
      </label>

      <label>
        密码
        <input
          v-model="form.password"
          name="password"
          type="password"
          autocomplete="current-password"
          required
        />
      </label>

      <button type="submit" :disabled="loading">
        {{ loading ? '登录中...' : '登录' }}
      </button>

      <p v-if="error" class="error" role="alert">{{ error }}</p>
    </form>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  username: '',
  password: ''
})
const loading = ref(false)
const error = ref('')

async function submit() {
  error.value = ''
  loading.value = true

  try {
    await auth.login({
      username: form.username,
      password: form.password
    })

    const rawRedirect = route.query.redirect
    const redirect = typeof rawRedirect === 'string' && rawRedirect.startsWith('/')
      ? rawRedirect
      : '/persons'

    await router.replace(redirect)
  } catch (e) {
    error.value = e?.message || '登录失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  background: linear-gradient(135deg, #eef2ff, #f8fafc);
}

.login-card {
  width: 100%;
  max-width: 380px;
  padding: 32px;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.12);
}

.login-card h1 {
  margin: 0 0 8px;
  font-size: 26px;
}

.subtitle {
  margin: 0 0 24px;
  color: #667085;
}

.login-card label {
  display: block;
  margin-top: 16px;
  font-weight: 600;
}

.login-card input {
  display: block;
  width: 100%;
  height: 42px;
  margin-top: 8px;
  padding: 0 12px;
  border: 1px solid #d0d5dd;
  border-radius: 10px;
  box-sizing: border-box;
}

.login-card button {
  width: 100%;
  height: 44px;
  margin-top: 22px;
  border: 0;
  border-radius: 10px;
  background: #4f7cff;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.login-card button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  margin: 14px 0 0;
  color: #d92d20;
}
</style>
