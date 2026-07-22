import React from 'react'
import authService from '../services/auth.service'

export default function Navbar() {
  const user = authService.getCurrentUser()

  const handleLogout = () => {
    authService.logout()
    window.location.href = '/'
  }

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Dashboard</p>
        <h1>Employee Operations Center</h1>
      </div>
      <div className="navbar-right">
        <span className="user-info">{user?.name}</span>
        <button className="secondary-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}
