import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authService from '../services/auth.service'
import { adminLogin } from '../api/axios'

export default function Login() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  try {
    const payload = {
      email: formData.email,
      password: formData.password,
    };

  const resp = await adminLogin(payload);
console.log("adminLogin_response", resp);
    if (!resp.status) {
      setError(resp.message);
      return;
    }

    localStorage.setItem("token", resp.token);

    localStorage.setItem(
      "authUser",
      JSON.stringify(resp.data)
    );

    navigate("/dashboard");

  } catch (err) {
    setError(err.message || "Login failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="page-shell login-shell">
      <div className="card login-card">
        <div className="card-header">
          <p className="eyebrow">Employee Management</p>
          <h1>Welcome back</h1>
          <p>Secure access to the employee dashboard.</p>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            <span>Email</span>
            <input type="email" name="email"  value={formData.email} placeholder="Enter your email" onChange={handleChange} required />
          </label>
          <label>
            <span>Password</span>
            <input type="password" name="password" value={formData.password} placeholder="Enter your password" onChange={handleChange} required />
          </label>
          {error ? <p className="error-text">{error}</p> : null}
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
          <p style={{ fontSize: '0.9rem', color: '#64748b', marginTop: '8px' }}>
            Ems@gmail.com / Ems@123
          </p>
        </form>
      </div>
    </div>
  )
}
