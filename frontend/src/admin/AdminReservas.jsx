import { useState, useEffect } from 'react'
import api from '../api/axios'

function AdminReservas() {
  const [reservas, setReservas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => { cargar() }, [])

  const cargar = async () => {
    try {
      const res = await api.get('/reservas')
      setReservas(res.data)
    } catch { setError('Error al cargar reservas') }
    finally { setLoading(false) }
  }

  const cambiarEstado = async (id, estado) => {
    try {
      await api.put(`/reservas/${id}/estado`, { estado })
      cargar()
    } catch { setError('Error al actualizar') }
  }

  const eliminar = async (id) => {
    if (!confirm('¿Eliminar reserva?')) return
    await api.delete(`/reservas/${id}`)
    cargar()
  }

  return (
    <div className="admin-seccion">
      <h2>📅 Gestión de Reservas</h2>
      {loading && <p className="loading">Cargando...</p>}
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Nombre</th><th>Fecha</th><th>Hora</th>
            <th>Personas</th><th>Ocasión</th><th>Estado</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {reservas.map(r => (
            <tr key={r.id}>
              <td>{r.nombre}<br /><small>{r.email}</small></td>
              <td>{r.fecha}</td>
              <td>{r.hora}</td>
              <td>{r.personas}</td>
              <td>{r.ocasion || '-'}</td>
              <td><span className={`estado ${r.estado}`}>{r.estado}</span></td>
              <td>
                {r.estado === 'pendiente' && <>
                  <button onClick={() => cambiarEstado(r.id, 'confirmada')}>✅</button>
                  <button onClick={() => cambiarEstado(r.id, 'cancelada')}>❌</button>
                </>}
                <button onClick={() => eliminar(r.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminReservas