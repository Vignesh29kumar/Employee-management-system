import api from '../api/axios'

const employeeService = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const endpoint = queryString ? `/employees?${queryString}` : '/employees'
    return api.get(endpoint)
  },

  getById: async (id) => {
    return api.get(`/employees/${id}`)
  },

  create: async (employee) => {
    return api.post('/employees', employee)
  },

  update: async (id, employee) => {
    return api.put(`/employees/${id}`, employee)
  },

  delete: async (id) => {
    return api.delete(`/employees/${id}`)
  },

  getAnalytics: async () => {
    return api.get('/analytics')
  },
}

export default employeeService
