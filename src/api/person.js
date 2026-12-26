import { authHttp } from './http'

export function listPersons(keyword) {
  return authHttp.get('/persons', {
    params: keyword ? { keyword } : {}
  })
}

export function createPerson(data) {
  return authHttp.post('/persons', data)
}

export function deletePerson(id) {
  return authHttp.delete(`/persons/${id}`)
}
