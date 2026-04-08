import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>SOHO <span>PUB</span></h3>
          <p>Café & Bar · Bogotá, Colombia</p>
        </div>
        <div className="footer-links">
          <h4>Navegación</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/menu">Menú</Link></li>
            <li><Link to="/galeria">Galería</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div className="footer-info">
          <h4>Horarios</h4>
          <p>Mar - Jue: 4:00pm - 11:00pm</p>
          <p>Vie - Dom: 4:00pm - 12:00am</p>
          <h4 style={{marginTop: '1rem'}}>Síguenos</h4>
          <a href="https://instagram.com/soho_pub" target="_blank" rel="noreferrer">📷 @soho_pub</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 SOHO PUB · Todos los derechos reservados</p>
      </div>
    </footer>
  )
}

export default Footer