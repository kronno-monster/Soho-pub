import { useState, useEffect } from 'react'
import api from '../api/axios'

function Galeria() {
  const [fotos, setFotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [seleccionada, setSeleccionada] = useState(null)

  useEffect(() => {
    api.get('/galeria')
      .then(res => setFotos(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  // Fotos hardcodeadas del bar mientras no haya en BD
  const fotosDefault = [
    { id: 1, imagen_url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600', descripcion: 'Ambiente SOHO' },
    { id: 2, imagen_url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600', descripcion: 'Nuestros cócteles' },
    { id: 3, imagen_url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600', descripcion: 'Bar nocturno' },
    { id: 4, imagen_url: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600', descripcion: 'Espacio acogedor' },
    { id: 5, imagen_url: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600', descripcion: 'Postres especiales' },
    { id: 6, imagen_url: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=600', descripcion: 'Noches SOHO' },
  ]

  const imagenes = fotos.length > 0 ? fotos : fotosDefault

  return (
    <main className="page-container">
      <div className="page-header">
        <h1>Nuestra <span>Galería</span></h1>
        <p>Momentos especiales en SOHO PUB</p>
      </div>

      {loading && <p className="loading">Cargando galería...</p>}

      <div className="galeria-grid">
        {imagenes.map(foto => (
          <div key={foto.id} className="galeria-item" onClick={() => setSeleccionada(foto)}>
            <img src={foto.imagen_url} alt={foto.descripcion} />
            <div className="galeria-overlay"><span>Ver</span></div>
          </div>
        ))}
      </div>

      {seleccionada && (
        <div className="modal" onClick={() => setSeleccionada(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSeleccionada(null)}>✕</button>
            <img src={seleccionada.imagen_url} alt={seleccionada.descripcion} />
            {seleccionada.descripcion && <p>{seleccionada.descripcion}</p>}
          </div>
        </div>
      )}
    </main>
  )
}

export default Galeria