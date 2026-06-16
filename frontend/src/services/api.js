const BASE_URL = '/api'

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token')
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers })
  const data = await res.json()
  if (!res.ok && !data.success) throw new Error(data.message || 'Erreur serveur')
  return data
}

export const api = {
  auth: {
    login: (email, password) =>
      request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
    register: (userData) =>
      request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
    me: () => request('/auth/me'),
    dashboard: () => request('/auth/dashboard')
  },
  projects: {
    list: (params = {}) => {
      const q = new URLSearchParams(params).toString()
      return request(`/projects${q ? `?${q}` : ''}`)
    },
    get: (id) => request(`/projects/${id}`),
    create: (data) => request('/projects', { method: 'POST', body: JSON.stringify(data) }),
    donate: (data) => request('/projects/donate', { method: 'POST', body: JSON.stringify(data) }),
    invest: (data) => request('/projects/invest', { method: 'POST', body: JSON.stringify(data) }),
    stats: () => request('/projects/stats')
  }
}
