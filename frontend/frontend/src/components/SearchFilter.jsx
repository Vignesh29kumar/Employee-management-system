import React from 'react'

    const departments = ['Engineering', 'Design', 'Marketing', 'HR', 'Sales','Developer','Tester','Manager','Team Lead','Intern']
    const statuses = ['Active', 'Deactive', 'Onleave']

export default function SearchFilter({ search, onSearchChange, department, onDepartmentChange, status, onStatusChange }) {
  return (
    <div className="filter-group">
      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      <select value={department} onChange={(e) => onDepartmentChange(e.target.value)}>
        <option value="all">
          All Departments
        </option>
        {departments?.map((dept) => (
          <option key={dept} value={dept == "all" ? "" : dept}>
            {dept}
          </option>
        ))}
      </select>
      <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
        <option value="all">All Status</option>
        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  )
}
