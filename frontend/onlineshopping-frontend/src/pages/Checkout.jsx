import React, { useEffect, useState } from 'react'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { user } = useAuth()
  const [address, setAddress] = useState('')
  const [placing, setPlacing] = useState(false)
  const [cartTotal, setCartTotal] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) return
    api.get(`/cart/${user.id}`).then(r => {
      const items = r.data || []
      const t = items.reduce((sum, it) => sum + (it.quantity * (it.product?.price ?? 0)), 0)
      setCartTotal(t)
      // Prefill address from user profile (call)
      api.get(`/users/${user.id}`).then(res => setAddress(res.data?.address || ''))
    }).catch(()=>{})
  }, [user])

  const placeOrder = async (e) => {
    e.preventDefault()
    setPlacing(true)
    try {
      const orderResp = await api.post('/orders', { userId: user.id, address })
      const order = orderResp.data
      // Dummy payment success via payments endpoint
      await api.post('/payments', { orderId: order.id, paymentStatus: 'SUCCESS' })
      alert('Order placed & payment success!')
      navigate('/orders')
    } catch (e) {
      console.error(e)
      alert('Failed to place order / payment')
    } finally { setPlacing(false) }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h3 className="mb-3">Checkout</h3>
        <div className="card">
          <div className="card-body">
            <form onSubmit={placeOrder}>
              <div className="mb-3">
                <label className="form-label">Shipping Address</label>
                <textarea className="form-control" rows="3" value={address} onChange={e=>setAddress(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Total Amount</label>
                <input className="form-control" value={`₹${cartTotal.toFixed(2)}`} readOnly />
              </div>
              <button className="btn btn-success w-100" disabled={placing}>
                {placing ? 'Placing Order...' : 'Pay & Place Order'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
