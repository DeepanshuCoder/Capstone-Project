import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        {product.imageUrl && <img src={product.imageUrl} className="card-img-top" alt={product.name} />}
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text text-muted small flex-grow-1">{product.description}</p>
          <div className="d-flex justify-content-between align-items-center">
            <span className="fw-bold">₹{Number(product.price).toFixed(2)}</span>
            <div className="btn-group">
              <Link to={`/products/${product.id}`} className="btn btn-sm btn-outline-primary">View</Link>
              {onAdd && <button className="btn btn-sm btn-primary" onClick={() => onAdd(product)}>Add</button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
