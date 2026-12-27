<template>
  <main class="login-page">
    <form class="login-card" @submit.prevent="submit">
      <h1>Six Degrees 登录</h1>
      <p class="subtitle">使用用户 ID 和密码登录</p>

      <p v-if="notice" class="notice" role="status">{{ notice }}</p>

      <label>
        用户 ID
        <input
          v-model.trim="form.userId"
          name="userId"
          autocomplete="username"
          maxlength="32"
          required
        />
        <span v-if="fieldErrors.userId" class="field-error">{{ fieldErrors.userId }}</span>
      </label>

      <label>
        密码
        <input
          v-model="form.password"
          name="password"
          type="password"
          autocomplete="current-password"
          maxlength="72"
          required
        />
        <span v-if="fieldErrors.password" class="field-error">{{ fieldErrors.password }}</span>
      </label>

      <button type="submit" :disabled="loading">
        {{ loading ? '登录中...' : '登录' }}
      </button>

      <p v-if="error" class="error" role="alert">{{ error }}</p>

      <p class="switch">
        还没有账号？
        <RouterLink :to="{ name: 'register' }">立即注册</RouterLink>
      </p>
    </form>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { resolveErrorMessage, toFieldErrors } from '@/utils/errors'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  userId: typeof route.query.userId === 'string' ? route.query.userId : '',
  password: ''
})
const loading = ref(false)
const error = ref('')
const fieldErrors = ref({})
const notice = ref(
  route.query.registered === '1'
    ? '注册成功，请登录'
    : route.query.passwordChanged === '1'
      ? '登录密码已修改，请使用新密码登录'
      : ''
)

function resolveRedirect() {
  const rawRedirect = route.query.redirect
  if (typeof rawRedirect === 'string' && rawRedirect.startsWith('/') && !rawRedirect.startsWith('//')) {
    return rawRedirect
  }
  return '/profile'
}

async function submit() {
  error.value = ''
  fieldErrors.value = {}
  notice.value = ''
  loading.value = true

  try {
    await auth.login({
      userId: form.userId,
      password: form.password
    })

    await router.replace(resolveRedirect())
  } catch (e) {
    fieldErrors.value = toFieldErrors(e?.data)
    error.value = resolveErrorMessage(e, '登录失败，请稍后重试')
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

.notice {
  margin: 0 0 12px;
  padding: 10px 12px;
  border-radius: 8px;
  background: #ecfdf3;
  color: #027a48;
  font-size: 14px;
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

.field-error {
  display: block;
  margin-top: 6px;
  color: #d92d20;
  font-size: 13px;
  font-weight: 400;
}

.error {
  margin: 14px 0 0;
  color: #d92d20;
}

.switch {
  margin: 18px 0 0;
  text-align: center;
  color: #667085;
  font-size: 14px;
}

.switch a {
  color: #315be0;
  font-weight: 600;
  text-decoration: none;
}

.switch a:hover {
  text-decoration: underline;
}
</style>
