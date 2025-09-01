import React, { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function CategoriesAdmin() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ name:'', description:'' })
  const [editing, setEditing] = useState(null)

  const load = async () => {
    const r = await api.get('/categories')
    setItems(r.data || [])
  }
  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    if (editing) await api.put(`/categories/${editing}`, form)
    else await api.post('/categories', form)
    setForm({ name:'', description:'' })
    setEditing(null)
    load()
  }

  const edit = (c) => { setEditing(c.id); setForm({ name:c.name||'', description:c.description||'' })}
  const del = async (id) => { if (!confirm('Delete?')) return; await api.delete(`/categories/${id}`); load() }

  return (
    <div>
      <h3 className="mb-3">Admin • Categories</h3>
      <form className="row g-2 mb-3" onSubmit={submit}>
        <div className="col-md-4"><input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
        <div className="col-md-6"><input className="form-control" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
        <div className="col-md-2"><button className="btn btn-primary w-100">{editing ? 'Update' : 'Add'}</button></div>
      </form>

      <div className="table-responsive">
        <table className="table">
          <thead><tr><th>ID</th><th>Name</th><th>Description</th><th></th></tr></thead>
          <tbody>
            {items.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td><td>{c.name}</td><td>{c.description}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>edit(c)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={()=>del(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
