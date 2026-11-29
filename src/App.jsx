import { NavLink, Routes, Route, Navigate } from 'react-router-dom'
import ProductsPage from './pages/ProductsPage'
import UsersPage from './pages/UsersPage'
import './app.css';
function App() {
  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">Bhunesh Ojha API ❤️🎯 </span>
          <div className="navbar-nav">
            <NavLink className=" nav-link" to="/products">Products</NavLink>
            <NavLink className="nav-link" to="/users">Users </NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/products" />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/users" element={<UsersPage />} />
      </Routes>
    </>
  )
}

export default App