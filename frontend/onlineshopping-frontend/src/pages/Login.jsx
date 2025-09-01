import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const r = await api.post('/auth/login', { email, password })
      // Expected JwtResponse: { token, id, email, role }
      const payload = { token: r.data.token, id: r.data.id, email: r.data.email, role: r.data.role }
      login(payload)
      navigate('/')
    } catch (e) {
      alert('Invalid credentials')
    } finally { setLoading(false) }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-4">
        <h3 className="mb-3">Login</h3>
        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-primary w-100" disabled={loading}>{loading? 'Logging in...' : 'Login'}</button>
        </form>
        <div className="mt-3">No account? <Link to="/register">Register</Link></div>
      </div>
    </div>
  )
}
