import { publicHttp, authHttp } from './http'

export function loginRequest(data) {
  return publicHttp.post('/auth/login', data)
}

export function registerRequest(data) {
  return publicHttp.post('/auth/register', data)
}

export function getMe() {
  return authHttp.get('/auth/me')
}
