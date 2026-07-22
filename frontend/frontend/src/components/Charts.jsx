import React from 'react'

export default function Charts({ analytics }) {
  if (!analytics) return null

  const departmentCounts = analytics.departmentCounts || {}
  const statusDistribution = analytics.statusDistribution || {}
  const totalEmployees = analytics.totalEmployees || 1

  return (
    <section className="analytics-grid">
      <article className="card analytics-card">
        <h3>Department Distribution</h3>
        <div className="bar-list">
          {Object.entries(departmentCounts).map(([dept, count]) => (
            <div key={dept} className="bar-item">
              <div className="bar-label">
                <span>{dept}</span>
                <span>{count}</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(count / totalEmployees) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="card analytics-card">
        <h3>Status Distribution</h3>
        <div className="status-pills">
          {Object.entries(statusDistribution).map(([status, count]) => (
            <div key={status} className="pill-card">
              <strong>{count}</strong>
              <span>{status}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}
