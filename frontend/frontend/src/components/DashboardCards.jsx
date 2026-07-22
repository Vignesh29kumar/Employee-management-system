import React from 'react'

export default function DashboardCards({ analytics }) {
  const cards = [
    { label: 'Total Employees', value: analytics?.totalEmployees || 0 },
    { label: 'Active Employees', value: analytics?.activeEmployees || 0 },
    { label: 'Departments', value: Object.keys(analytics?.departmentCounts || {}).length },
    { label: 'Deactive/On Leave', value: (analytics?.totalEmployees || 0) - (analytics?.activeEmployees || 0) },
  ]

  return (
    <section className="stats-grid">
      {cards?.map((card, index) => (
        <article key={index} className="stat-card">
          <p>{card.label}</p>
          <strong>{card.value}</strong>
        </article>
      ))}
    </section>
  )
}
