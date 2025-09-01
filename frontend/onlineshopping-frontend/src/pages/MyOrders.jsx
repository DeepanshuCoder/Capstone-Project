import React, { useEffect, useState } from 'react'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function MyOrders() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])

  useEffect(() => {
    if (!user) return
    api.get(`/orders/${user.id}`).then(r => setOrders(r.data || [])).catch(() => {})
  }, [user])

  return (
    <div>
      <h3 className="mb-3">My Orders</h3>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr><th>ID</th><th>Status</th><th>Total</th><th>Date</th></tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.status}</td>
                <td>₹{Number(o.totalAmount ?? 0).toFixed(2)}</td>
                <td>{o.orderDate ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <div>No orders yet.</div>}
      </div>
    </div>
  )
}
