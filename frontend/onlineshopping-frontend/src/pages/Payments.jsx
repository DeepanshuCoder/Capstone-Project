import React, { useEffect, useState } from 'react'
import api from '../services/api.js'

export default function Payments() {
  const [data, setData] = useState([])

  useEffect(() => {
    api.get('/payments/my').then(r => setData(r.data || [])).catch(()=>{})
  }, [])

  return (
    <div>
      <h3 className="mb-3">My Payments</h3>
      <div className="table-responsive">
        <table className="table">
          <thead><tr><th>ID</th><th>Order</th><th>Status</th><th>Date</th><th>Txn ID</th></tr></thead>
          <tbody>
          {data.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.order?.id}</td>
              <td>{p.paymentStatus}</td>
              <td>{p.paymentDate}</td>
              <td>{p.transactionId}</td>
            </tr>
          ))}
          </tbody>
        </table>
        {data.length === 0 && <div>No payment history.</div>}
      </div>
    </div>
  )
}
