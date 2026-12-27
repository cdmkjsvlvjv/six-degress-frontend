import { defineStore } from 'pinia'
import { LEGACY_TOKEN_KEY, TOKEN_KEY } from '@/api/http'
import { getMe, loginRequest } from '@/api/auth'
import { getUserInfo, editUserInfo, editUserProfile } from '@/api/userInfo'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || '',
    user: null,
    profile: null
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token)
  },

  actions: {
    async login(credentials) {
      const result = await loginRequest(credentials)
      this.token = result.data.token
      this.user = result.data.user
      this.profile = null
      localStorage.setItem(TOKEN_KEY, this.token)
      localStorage.removeItem(LEGACY_TOKEN_KEY)
    },

    async loadMe() {
      const result = await getMe()
      this.user = result.data
    },

    setProfile(userInfo) {
      this.profile = userInfo
      return userInfo
    },

    async loadProfile() {
      if (!this.user) {
        await this.loadMe()
      }
      if (!this.user) {
        throw new Error('登录状态已失效，请重新登录')
      }
      const { data } = await getUserInfo(this.user.id)
      return this.setProfile(data)
    },

    async saveUserInfo(payload) {
      const { data } = await editUserInfo(payload)
      return this.setProfile(data)
    },

    async uploadProfile(image) {
      if (!this.user) {
        throw new Error('登录状态已失效，请重新登录')
      }
      const { data } = await editUserProfile({
        image,
        userId: this.user.id
      })
      return this.setProfile(data)
    },

    logout() {
      this.token = ''
      this.user = null
      this.profile = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(LEGACY_TOKEN_KEY)
    }
  }
})
