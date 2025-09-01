import React, { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function ProductsAdmin() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ name:'', description:'', price:'', stock:'', category:{ id:'' }, imageUrl:'' })
  const [editing, setEditing] = useState(null)

  const load = async () => {
    const [p, c] = await Promise.all([api.get('/products'), api.get('/categories')])
    setProducts(p.data || [])
    setCategories(c.data || [])
  }
  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price||0), stock: Number(form.stock||0) }
    if (payload.category?.id) payload.category = { id: Number(payload.category.id) }
    if (editing) await api.put(`/products/${editing}`, payload)
    else await api.post('/products', payload)
    setForm({ name:'', description:'', price:'', stock:'', category:{ id:'' }, imageUrl:'' })
    setEditing(null)
    load()
  }

  const edit = (p) => {
    setEditing(p.id)
    setForm({
      name: p.name || '',
      description: p.description || '',
      price: p.price || '',
      stock: p.stock || '',
      category: { id: p.category?.id || '' },
      imageUrl: p.imageUrl || ''
    })
  }

  const del = async (id) => {
    if (!confirm('Delete product?')) return
    await api.delete(`/products/${id}`)
    load()
  }

  return (
    <div>
      <h3 className="mb-3">Admin • Products</h3>

      <div className="card mb-4">
        <div className="card-body">
          <form className="row g-2" onSubmit={submit}>
            <div className="col-md-4"><input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
            <div className="col-md-4"><input className="form-control" placeholder="Image URL" value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} /></div>
            <div className="col-md-4"><input className="form-control" placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required /></div>
            <div className="col-md-4"><input className="form-control" placeholder="Stock" type="number" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})} required /></div>
            <div className="col-md-4">
              <select className="form-select" value={form.category.id} onChange={e=>setForm({...form,category:{id:e.target.value}})} required>
                <option value="">Choose category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="col-12"><textarea className="form-control" rows="2" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
            <div className="col-12"><button className="btn btn-primary">{editing ? 'Update' : 'Add'} Product</button></div>
          </form>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead><tr><th>ID</th><th>Name</th><th>Price</th><th>Stock</th><th>Category</th><th></th></tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>₹{Number(p.price).toFixed(2)}</td>
                <td>{p.stock}</td>
                <td>{p.category?.name}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>edit(p)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={()=>del(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
