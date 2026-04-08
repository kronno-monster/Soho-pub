function Nosotros() {
  return (
    <main className="page-container">
      <div className="page-header">
        <h1>Sobre <span>Nosotros</span></h1>
        <p>Conoce la historia detrás de SOHO PUB</p>
      </div>

      <div className="nosotros-content">
        <div className="nosotros-text">
          <h2>Un espacio para <span>vivir</span></h2>
          <p>SOHO PUB nació con la idea de crear un lugar único en Bogotá donde las personas pudieran disfrutar de buena música, excelentes cócteles y postres artesanales en un ambiente acogedor y sofisticado.</p>
          <p>Somos un Café & Bar ubicado en el corazón de Bogotá, abiertos de martes a domingo para ofrecerte la mejor experiencia.</p>
          <div className="nosotros-valores">
            <div className="valor">
              <span>🍹</span>
              <h4>Calidad</h4>
              <p>Ingredientes frescos y seleccionados</p>
            </div>
            <div className="valor">
              <span>💜</span>
              <h4>Ambiente</h4>
              <p>Espacios únicos y decoración especial</p>
            </div>
            <div className="valor">
              <span>⭐</span>
              <h4>Experiencia</h4>
              <p>Momentos inolvidables para cada ocasión</p>
            </div>
          </div>
        </div>

        <div className="nosotros-horarios">
          <h3>Horarios</h3>
          <div className="horario-item">
            <span>Martes - Jueves</span>
            <span>4:00pm - 11:00pm</span>
          </div>
          <div className="horario-item">
            <span>Viernes - Domingo</span>
            <span>4:00pm - 12:00am</span>
          </div>
          <div className="horario-item lunes">
            <span>Lunes</span>
            <span>Cerrado</span>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Nosotros