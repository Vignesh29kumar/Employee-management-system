import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page-shell" style={{ display: 'grid', placeItems: 'center', background: '#f8fafc' }}>
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '16px', color: '#1d4ed8' }}>404</h1>
        <h2 style={{ marginBottom: '16px' }}>Page Not Found</h2>
        <p style={{ marginBottom: '24px', color: '#64748b' }}>The page you're looking for doesn't exist.</p>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <button className="primary-btn">Go to Login</button>
        </Link>
      </div>
    </div>
  )
}
