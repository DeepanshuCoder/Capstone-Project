import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.js'

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', address:'', phone:'' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/auth/register', form)
      alert('Registered! Please login.')
      navigate('/login')
    } catch (e) {
      alert('Registration failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h3 className="mb-3">Register</h3>
        <form onSubmit={submit}>
          <div className="row g-2">
            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input className="form-control" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone</label>
              <input className="form-control" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
            </div>
            <div className="col-12">
              <label className="form-label">Address</label>
              <input className="form-control" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
            </div>
          </div>
          <button className="btn btn-primary w-100 mt-3" disabled={loading}>{loading? 'Please wait...' : 'Register'}</button>
        </form>
      </div>
    </div>
  )
}
