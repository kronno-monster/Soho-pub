function Contacto() {
  return (
    <main className="page-container">
      <div className="page-header">
        <h1>Contáctanos</h1>
        <p>Estamos aquí para atenderte</p>
      </div>

      <div className="contacto-grid">
        <div className="contacto-info">
          <div className="contacto-item">
            <span>📍</span>
            <div>
              <h4>Ubicación</h4>
              <p>Barrio La Soledad, Bogotá, Colombia</p>
            </div>
          </div>
          <div className="contacto-item">
            <span>🕐</span>
            <div>
              <h4>Horarios</h4>
              <p>Mar - Jue: 4pm - 11pm</p>
              <p>Vie - Dom: 4pm - 12am</p>
            </div>
          </div>
          <div className="contacto-item">
            <span>📷</span>
            <div>
              <h4>Instagram</h4>
              <a href="https://instagram.com/soho_pub" target="_blank" rel="noreferrer">@soho_pub</a>
            </div>
          </div>
          <div className="contacto-item">
            <span>🎵</span>
            <div>
              <h4>TikTok</h4>
              <a href="https://tiktok.com/@soho_pub" target="_blank" rel="noreferrer">@soho_pub</a>
            </div>
          </div>
        </div>

        <div className="mapa-container">
          <iframe
            title="Ubicación SOHO PUB"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.7!2d-74.0721!3d4.6486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMzgnNTQuOSJOIDc0wrAwNCcxOS42Ilc!5e0!3m2!1ses!2sco!4v1"
            allowFullScreen loading="lazy"
          />
        </div>
      </div>
    </main>
  )
}

export default Contacto