import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { user } = useAuth()

  useEffect(() => {
    api.get(`/products/${id}`).then(r => setProduct(r.data)).catch(()=>{})
  }, [id])

  const add = async () => {
    if (!user) return alert('Please login first')
    await api.post('/cart', { userId: user.id, productId: product.id, quantity: 1 })
    alert('Added to cart')
  }

  if (!product) return <div>Loading...</div>
  return (
    <div className="row">
      <div className="col-md-5">
        {product.imageUrl && <img src={product.imageUrl} className="img-fluid rounded" alt={product.name} />}
      </div>
      <div className="col-md-7">
        <h3>{product.name}</h3>
        <p className="text-muted">{product.description}</p>
        <h4 className="mb-3">₹{Number(product.price).toFixed(2)}</h4>
        <button className="btn btn-primary" onClick={add}>Add to cart</button>
      </div>
    </div>
  )
}
