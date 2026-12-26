import { defineStore } from 'pinia'
import { TOKEN_KEY } from '@/api/http'
import { getMe, loginRequest } from '@/api/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || '',
    user: null
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    isAdmin: (state) => state.user?.role === 'ADMIN'
  },

  actions: {
    async login(credentials) {
      const result = await loginRequest(credentials)
      this.token = result.data.token
      this.user = result.data.user
      localStorage.setItem(TOKEN_KEY, this.token)
    },

    async loadMe() {
      const result = await getMe()
      this.user = result.data
    },

    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem(TOKEN_KEY)
    }
  }
})
