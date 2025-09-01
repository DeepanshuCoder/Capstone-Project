import React, { useEffect, useState } from 'react'
import api from '../services/api.js'
import ProductCard from '../components/ProductCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [q, setQ] = useState({ name: '', categoryId: '', minPrice: '', maxPrice: '' })
  const { user } = useAuth()

  const fetchProducts = async () => {
    setLoading(true)
    try {
      // Send filters as query params if present
      const params = {}
      if (q.name) params.name = q.name
      if (q.categoryId) params.categoryId = q.categoryId
      if (q.minPrice) params.minPrice = q.minPrice
      if (q.maxPrice) params.maxPrice = q.maxPrice

      const resp = await api.get('/products', { params })
      setProducts(resp.data || [])
    } catch (e) {
      console.error(e)
      alert('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data || [])).catch(()=>{})
  }, [])

  const addToCart = async (product) => {
    if (!user) return alert('Please login first')
    try {
      await api.post('/cart', { userId: user.id, productId: product.id, quantity: 1 })
      alert('Added to cart')
    } catch (e) {
      console.error(e)
      alert('Failed to add to cart')
    }
  }

  const onSearch = (e) => {
    e.preventDefault()
    fetchProducts()
  }

  return (
    <div>
      <div className="bg-light p-3 rounded mb-3">
        <form className="row g-2 align-items-end" onSubmit={onSearch}>
          <div className="col-12 col-md-3">
            <label className="form-label">Name</label>
            <input className="form-control" value={q.name} onChange={e=>setQ({...q, name:e.target.value})} placeholder="Search name..." />
          </div>
          <div className="col-12 col-md-3">
            <label className="form-label">Category</label>
            <select className="form-select" value={q.categoryId} onChange={e=>setQ({...q, categoryId:e.target.value})}>
              <option value="">All</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label">Min Price</label>
            <input type="number" className="form-control" value={q.minPrice} onChange={e=>setQ({...q, minPrice:e.target.value})} />
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label">Max Price</label>
            <input type="number" className="form-control" value={q.maxPrice} onChange={e=>setQ({...q, maxPrice:e.target.value})} />
          </div>
          <div className="col-12 col-md-2">
            <button className="btn btn-primary w-100" type="submit" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>
      </div>

      <div className="row row-cols-1 row-cols-md-3 g-3">
        {products.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} />)}
      </div>
      {!loading && products.length === 0 && <div className="text-center text-muted mt-4">No products found.</div>}
    </div>
  )
}
