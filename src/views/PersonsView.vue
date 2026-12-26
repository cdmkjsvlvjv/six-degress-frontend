<template>
  <main class="persons-page">
    <header class="header">
      <div>
        <h1>人物列表</h1>
        <p class="subtitle">
          当前账号：{{ auth.user?.username }}
          <span class="role">{{ roleLabel }}</span>
        </p>
      </div>
      <button type="button" class="ghost" @click="logout">退出登录</button>
    </header>

    <p v-if="error" class="error" role="alert">{{ error }}</p>

    <form class="create-form" @submit.prevent="create">
      <div class="field">
        <input
          v-model.trim="form.name"
          placeholder="姓名"
          maxlength="100"
          required
        />
        <span v-if="fieldErrors.name" class="field-error">{{ fieldErrors.name }}</span>
      </div>
      <div class="field">
        <input
          v-model.trim="form.bio"
          placeholder="简介（可选）"
          maxlength="500"
        />
        <span v-if="fieldErrors.bio" class="field-error">{{ fieldErrors.bio }}</span>
      </div>
      <button type="submit" :disabled="saving">
        {{ saving ? '提交中...' : '新增人物' }}
      </button>
    </form>

    <div class="toolbar">
      <form class="search-form" @submit.prevent="load">
        <input
          v-model.trim="keyword"
          placeholder="按姓名搜索"
          maxlength="100"
        />
        <button type="submit" :disabled="loading">搜索</button>
        <button
          v-if="keyword"
          type="button"
          class="ghost"
          :disabled="loading"
          @click="clearKeyword"
        >
          清空
        </button>
      </form>
      <div class="toolbar-info">
        <span>共 {{ persons.length }} 条</span>
        <button type="button" class="ghost" :disabled="loading" @click="load">
          {{ loading ? '加载中...' : '刷新' }}
        </button>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
        <tr>
          <th>ID</th>
          <th>姓名</th>
          <th>简介</th>
          <th>创建时间</th>
          <th v-if="auth.isAdmin">操作</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="person in persons" :key="person.id">
          <td>{{ person.id }}</td>
          <td>
            <RouterLink
              class="name-link"
              :to="{ name: 'person-detail', params: { id: person.id } }"
            >
              {{ person.name }}
            </RouterLink>
          </td>
          <td>{{ person.bio || '-' }}</td>
          <td>{{ formatTime(person.createdAt) }}</td>
          <td v-if="auth.isAdmin">
            <button type="button" class="danger" @click="remove(person)">删除</button>
          </td>
        </tr>
        <tr v-if="!loading && persons.length === 0">
          <td :colspan="auth.isAdmin ? 5 : 4" class="empty">
            {{ keyword ? '未找到匹配的人物' : '暂无人物数据' }}
          </td>
        </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { createPerson, deletePerson, listPersons } from '@/api/person'
import { toFieldErrors } from '@/utils/errors'

const router = useRouter()
const auth = useAuthStore()

const persons = ref([])
const keyword = ref('')
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const fieldErrors = ref({})
const form = reactive({
  name: '',
  bio: ''
})

const roleLabel = computed(() => {
  if (auth.user?.role === 'ADMIN') {
    return '管理员'
  }
  if (auth.user?.role === 'USER') {
    return '普通用户'
  }
  return auth.user?.role || '-'
})

async function load() {
  loading.value = true
  error.value = ''

  try {
    const result = await listPersons(keyword.value)
    persons.value = result.data
  } catch (e) {
    error.value = e?.message || '加载人物列表失败'
  } finally {
    loading.value = false
  }
}

function clearKeyword() {
  keyword.value = ''
  load()
}

async function create() {
  saving.value = true
  error.value = ''
  fieldErrors.value = {}

  try {
    await createPerson({
      name: form.name,
      bio: form.bio
    })
    form.name = ''
    form.bio = ''
    await load()
  } catch (e) {
    fieldErrors.value = toFieldErrors(e?.data)
    error.value = e?.message || '新增人物失败'
  } finally {
    saving.value = false
  }
}

async function remove(person) {
  if (!window.confirm(`确认删除人物「${person.name}」？`)) {
    return
  }

  error.value = ''
  try {
    await deletePerson(person.id)
    await load()
  } catch (e) {
    error.value = e?.message || '删除失败'
  }
}

function logout() {
  auth.logout()
  router.replace({ name: 'login' })
}

function formatTime(value) {
  if (!value) {
    return '-'
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString()
}

onMounted(load)
</script>

<style scoped>
.persons-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 32px 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;
}

.header h1 {
  margin: 0 0 8px;
}

.subtitle {
  margin: 0;
  color: #667085;
}

.role {
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: #eef2ff;
  color: #315be0;
  font-size: 12px;
}

.create-form {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 18px;
}

.field {
  flex: 1 1 220px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field input {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
}

.field-error {
  color: #d92d20;
  font-size: 13px;
  line-height: 1.4;
}

button {
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 8px;
  background: #4f7cff;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ghost {
  background: #eef2ff;
  color: #315be0;
}

.danger {
  height: 32px;
  padding: 0 12px;
  background: #fee4e2;
  color: #b42318;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  color: #667085;
}

.search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.search-form input {
  width: 220px;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
}

.toolbar-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid #e4e7ec;
  border-radius: 12px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 12px;
  border-bottom: 1px solid #e4e7ec;
  text-align: left;
}

th {
  color: #667085;
  font-size: 13px;
  white-space: nowrap;
}

tbody tr:last-child td {
  border-bottom: 0;
}

.name-link {
  color: #315be0;
  text-decoration: none;
}

.name-link:hover {
  text-decoration: underline;
}

.empty {
  padding: 28px;
  text-align: center;
  color: #667085;
}

.error {
  margin: 0 0 14px;
  color: #d92d20;
}
</style>
