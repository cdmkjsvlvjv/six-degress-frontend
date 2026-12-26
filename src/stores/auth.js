import { defineStore } from 'pinia'
import { LEGACY_TOKEN_KEY, TOKEN_KEY } from '@/api/http'
import { getMe, loginRequest } from '@/api/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || '',
    user: null
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token)
  },

  actions: {
    async login(credentials) {
      const result = await loginRequest(credentials)
      this.token = result.data.token
      this.user = result.data.user
      localStorage.setItem(TOKEN_KEY, this.token)
      localStorage.removeItem(LEGACY_TOKEN_KEY)
    },

    async loadMe() {
      const result = await getMe()
      this.user = result.data
    },

    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(LEGACY_TOKEN_KEY)
    }
  }
})
