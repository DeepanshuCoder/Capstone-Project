import React, { useEffect, useState } from 'react'
import api from '../../services/api.js'

export default function OrdersAdmin() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('CONFIRMED')

  const load = async () => {
    const r = await api.get('/orders')
    setItems(r.data || [])
  }
  useEffect(() => { load() }, [])

  const update = async (id) => {
    await api.put(`/orders/${id}`, { status })
    load()
  }

  return (
    <div>
      <h3 className="mb-3">Admin • Orders</h3>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead><tr><th>ID</th><th>User</th><th>Status</th><th>Total</th><th>Actions</th></tr></thead>
          <tbody>
            {items.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.user?.email}</td>
                <td>{o.status}</td>
                <td>₹{Number(o.totalAmount ?? 0).toFixed(2)}</td>
                <td>
                  <div className="d-flex gap-2">
                    <select className="form-select form-select-sm" value={status} onChange={e=>setStatus(e.target.value)}>
                      {['PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <button className="btn btn-sm btn-primary" onClick={()=>update(o.id)}>Update</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
