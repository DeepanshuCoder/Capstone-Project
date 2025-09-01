import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🛍️ OnlineShop</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            {user && <li className="nav-item"><NavLink className="nav-link" to="/cart">Cart</NavLink></li>}
            {user && <li className="nav-item"><NavLink className="nav-link" to="/orders">My Orders</NavLink></li>}
            {user && <li className="nav-item"><NavLink className="nav-link" to="/payments">Payments</NavLink></li>}
            {user?.role === 'ADMIN' && (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Admin</a>
                <ul className="dropdown-menu">
                  <li><NavLink className="dropdown-item" to="/admin/products">Products</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/admin/categories">Categories</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/admin/orders">Orders</NavLink></li>
                </ul>
              </li>
            )}
          </ul>
          <ul className="navbar-nav ms-auto">
            {!user ? (
              <>
                <li className="nav-item"><NavLink className="nav-link" to="/login">Login</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/register">Register</NavLink></li>
              </>
            ) : (
              <li className="nav-item d-flex align-items-center">
                <Link to="/profile" className="nav-link text-white me-2">{user.email}</Link>
                <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}
