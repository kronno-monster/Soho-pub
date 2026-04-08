import { useState, useEffect } from 'react'
import api from '../api/axios'

function Menu() {
  const [categorias, setCategorias] = useState([])
  const [activa, setActiva] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await api.get('/menu')
        setCategorias(res.data)
        if (res.data.length > 0) setActiva(res.data[0].id)
      } catch {
        setError('Error al cargar el menú')
      } finally {
        setLoading(false)
      }
    }
    cargar()
  }, [])

  const categoriaActiva = categorias.find(c => c.id === activa)

  return (
    <main className="page-container">
      <div className="page-header">
        <h1>Nuestra <span>Carta</span></h1>
        <p>Descubre todo lo que SOHO PUB tiene para ti</p>
      </div>

      {loading && <p className="loading">Cargando menú...</p>}
      {error && <p className="error">{error}</p>}

      <div className="menu-tabs">
        {categorias.map(cat => (
          <button key={cat.id} onClick={() => setActiva(cat.id)}
            className={activa === cat.id ? 'tab-activo' : ''}>
            {cat.icono} {cat.nombre}
          </button>
        ))}
      </div>

      {categoriaActiva && (
        <div className="menu-grid">
          {categoriaActiva.menu_items?.filter(i => i.disponible).map(item => (
            <div key={item.id} className="menu-card">
              {item.imagen_url
                ? <img src={item.imagen_url} alt={item.nombre} />
                : <div className="menu-card-placeholder">{categoriaActiva.icono}</div>
              }
              <div className="menu-card-body">
                <h3>{item.nombre}</h3>
                <p>{item.descripcion}</p>
                <span className="precio">${item.precio?.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default Menu