import React, { useEffect, useState } from 'react'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const r = await api.get(`/cart/${user.id}`)
      setItems(r.data || [])
    } catch (e) {
      alert('Failed to load cart')
    } finally { setLoading(false) }
  }

  useEffect(() => { if (user) load() }, [user])

  const removeItem = async (id) => {
    if (!confirm('Remove this item?')) return
    await api.delete(`/cart/${id}`)
    load()
  }

  const total = items.reduce((sum, it) => sum + (it.quantity * (it.product?.price ?? 0)), 0)

  return (
    <div>
      <h3 className="mb-3">My Cart</h3>
      {items.length === 0 ? <div>No items in cart.</div> : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
            <tbody>
              {items.map(ci => (
                <tr key={ci.id}>
                  <td>{ci.product?.name}</td>
                  <td>₹{Number(ci.product?.price ?? 0).toFixed(2)}</td>
                  <td>{ci.quantity}</td>
                  <td>₹{Number((ci.product?.price ?? 0) * ci.quantity).toFixed(2)}</td>
                  <td><button className="btn btn-sm btn-outline-danger" onClick={()=>removeItem(ci.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="d-flex justify-content-between">
            <strong>Total: ₹{total.toFixed(2)}</strong>
            <Link to="/checkout" className="btn btn-primary">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  )
}
