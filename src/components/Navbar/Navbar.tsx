import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../services/auth.service'
import { useAuth } from '../services/authcontext'
import './NavbarStyle.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isLoggedIn, setIsLoggedIn } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <span className="navbar-logo">GYMTRACKER</span>

      <ul className="navbar-links">
        <li><Link to="/dashboard">Entrenamientos</Link></li>
        <li><Link to="/routines">Rutinas</Link></li>
        {/* <li><Link to="/settings">Ajustes</Link></li> */}
      </ul>

      <div className="navbar-actions">
        {isLoggedIn ? (
          <button className="btn-ghost" onClick={handleLogout}>Cerrar sesión</button>
        ) : (
          <>
            <Link to="/login" className="btn-ghost">Iniciar sesión</Link>
            <Link to="/register" className="btn-accent">Registrarse</Link>
          </>
        )}
      </div>

      <button className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      {menuOpen && (
        <div className="navbar-mobile-menu" onClick={() => setMenuOpen(false)}>
          <Link to="/dashboard">Entrenamientos</Link>
          <Link to="/routines">Rutinas</Link>
          <Link to="/settings">Ajustes</Link>
          <div className="mobile-menu-actions">
            {isLoggedIn ? (
              <button className="btn-ghost" onClick={handleLogout}>Cerrar sesión</button>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">Iniciar sesión</Link>
                <Link to="/register" className="btn-accent">Registrarse</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}