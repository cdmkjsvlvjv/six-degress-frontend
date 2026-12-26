import axios from 'axios'

export const TOKEN_KEY = 'six-degrees-token'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

function createClient(withAuth) {
  const client = axios.create({
    baseURL,
    timeout: 10000
  })

  if (withAuth) {
    client.interceptors.request.use((config) => {
      const token = localStorage.getItem(TOKEN_KEY)
      if (token) {
        config.headers = config.headers ?? {}
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    })
  }

  client.interceptors.response.use(
    (response) => {
      const result = response.data
      if (result && result.code === 200) {
        return result
      }
      return Promise.reject({
        status: response.status,
        code: result?.code ?? response.status,
        message: result?.message ?? '请求失败',
        data: result?.data ?? null
      })
    },
    (error) => {
      const response = error.response
      const result = response?.data

      if (response?.status === 401) {
        localStorage.removeItem(TOKEN_KEY)
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      }

      return Promise.reject({
        status: response?.status,
        code: result?.code ?? response?.status,
        message: result?.message ?? '无法连接服务器，请稍后重试',
        data: result?.data ?? null
      })
    }
  )

  return client
}

/** 公开接口：登录、注册，不携带旧 Token */
export const publicHttp = createClient(false)

/** 需要登录的接口：自动携带 Authorization 请求头 */
export const authHttp = createClient(true)
