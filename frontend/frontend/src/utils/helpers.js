export const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export const getStatusColor = (status) => {
  const colors = {
    Active: '#10b981',
    Inactive: '#ef4444',
    'On Leave': '#f59e0b',
  }
  return colors[status] || '#6b7280'
}

export const calculatePagination = (total, itemsPerPage, currentPage) => {
  const totalPages = Math.max(1, Math.ceil(total / itemsPerPage))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * itemsPerPage
  return { totalPages, safePage, startIndex }
}

export const filterEmployees = (employees, search, department, status) => {
  return employees.filter((employee) => {
    const query = search.toLowerCase()
    const matchesSearch = !query || employee.name.toLowerCase().includes(query) || employee.email.toLowerCase().includes(query)
    const matchesDepartment = department === 'all' || employee.department === department
    const matchesStatus = status === 'all' || employee.status === status
    return matchesSearch && matchesDepartment && matchesStatus
  })
}

export const seedEmployees = [
  {
    id: 1,
    name: 'Aarav Sharma',
    email: 'aarav@example.com',
    department: 'Engineering',
    designation: 'Frontend Developer',
    status: 'Active',
    joiningDate: '2023-04-15',
  },
  {
    id: 2,
    name: 'Mira Patel',
    email: 'mira@example.com',
    department: 'Design',
    designation: 'Product Designer',
    status: 'Active',
    joiningDate: '2022-11-02',
  },
  {
    id: 3,
    name: 'Daniel Kim',
    email: 'daniel@example.com',
    department: 'Marketing',
    designation: 'Marketing Lead',
    status: 'Inactive',
    joiningDate: '2021-07-14',
  },
  {
    id: 4,
    name: 'Sofia Alvarez',
    email: 'sofia@example.com',
    department: 'HR',
    designation: 'HR Manager',
    status: 'Active',
    joiningDate: '2024-01-09',
  },
  {
    id: 5,
    name: 'Rohan Gupta',
    email: 'rohan@example.com',
    department: 'Engineering',
    designation: 'Backend Developer',
    status: 'On Leave',
    joiningDate: '2023-09-21',
  },
]
