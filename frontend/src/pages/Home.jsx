import { Link } from 'react-router-dom'

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-sub">Café & Bar · Bogotá</p>
          <h1>Bienvenido a<br /><span>SOHO PUB</span></h1>
          <p className="hero-desc">Cócteles, postres, waffles y mucho más.<br />Un espacio único para vivir momentos inolvidables.</p>
          <div className="hero-btns">
            <Link to="/reservas" className="btn-primary">Reservar Mesa</Link>
            <Link to="/menu" className="btn-secondary">Ver Menú</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <span>🍹</span>
          <h3>Cócteles</h3>
          <p>Preparados por nuestros bartenders con los mejores ingredientes</p>
        </div>
        <div className="feature-card">
          <span>🍰</span>
          <h3>Postres</h3>
          <p>Brownies, cheesecakes y más delicias artesanales</p>
        </div>
        <div className="feature-card">
          <span>🧇</span>
          <h3>Waffles</h3>
          <p>Crujientes y deliciosos con toppings a tu gusto</p>
        </div>
        <div className="feature-card">
          <span>☕</span>
          <h3>Café</h3>
          <p>Espresso, cappuccino y más bebidas calientes</p>
        </div>
      </section>

      <section className="cta">
        <h2>¿Listo para una noche especial?</h2>
        <p>Reserva tu mesa y vive la experiencia SOHO</p>
        <Link to="/reservas" className="btn-primary">Hacer una Reserva</Link>
      </section>
    </main>
  )
}

export default Home