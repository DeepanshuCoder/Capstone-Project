import React, { useEffect, useState } from 'react'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Profile() {
  const { user, login } = useAuth()
  const [profile, setProfile] = useState({ name: '', email: '', address: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!user) return
    setLoading(true)
    api.get(`/users/${user.id}`)
      .then(r => {
        const d = r.data || {}
        setProfile({ name: d.name || '', email: d.email || '', address: d.address || '', phone: d.phone || '' })
      })
      .catch(() => alert('Failed to load profile'))
      .finally(() => setLoading(false))
  }, [user])

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put(`/users/${user.id}`, profile)
      // Optionally update local auth info (email)
      const updated = { ...user, email: profile.email }
      login(updated)
      alert('Profile updated')
    } catch (e) {
      console.error(e)
      alert('Update failed')
    } finally { setSaving(false) }
  }

  if (loading) return <div>Loading profile...</div>

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h3 className="mb-3">My Profile</h3>
        <form onSubmit={save}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input className="form-control" value={profile.name} onChange={e=>setProfile({...profile,name:e.target.value})} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={profile.email} onChange={e=>setProfile({...profile,email:e.target.value})} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input className="form-control" value={profile.phone} onChange={e=>setProfile({...profile,phone:e.target.value})} />
          </div>
          <div className="mb-3">
            <label className="form-label">Address</label>
            <textarea className="form-control" rows="3" value={profile.address} onChange={e=>setProfile({...profile,address:e.target.value})}></textarea>
          </div>
          <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Profile'}</button>
        </form>
      </div>
    </div>
  )
}
