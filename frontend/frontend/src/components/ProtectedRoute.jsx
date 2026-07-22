import React from 'react'
import { Navigate } from 'react-router-dom'
import authService from '../services/auth.service'

export default function ProtectedRoute({ children }) {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/" replace />
  }

  return children
}
