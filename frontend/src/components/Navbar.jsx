import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">SOHO <span>PUB</span></Link>
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>
      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Inicio</Link></li>
        <li><Link to="/menu" onClick={() => setMenuOpen(false)}>Menú</Link></li>
        <li><Link to="/galeria" onClick={() => setMenuOpen(false)}>Galería</Link></li>
        <li><Link to="/nosotros" onClick={() => setMenuOpen(false)}>Nosotros</Link></li>
        <li><Link to="/contacto" onClick={() => setMenuOpen(false)}>Contacto</Link></li>
        <li><Link to="/reservas" className="btn-reserva" onClick={() => setMenuOpen(false)}>Reservar</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar