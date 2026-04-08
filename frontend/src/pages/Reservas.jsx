import { useState } from 'react'
import api from '../api/axios'

function Reservas() {
  const [form, setForm] = useState({
    nombre: '', email: '', telefono: '',
    fecha: '', hora: '', personas: 2,
    ocasion: '', mensaje: ''
  })
  const [loading, setLoading] = useState(false)
  const [exito, setExito] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await api.post('/reservas', form)
      setExito(true)
      setForm({ nombre: '', email: '', telefono: '', fecha: '', hora: '', personas: 2, ocasion: '', mensaje: '' })
    } catch (err) {
      setError(err.response?.data?.error || 'Error al enviar la reserva')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-container">
      <div className="page-header">
        <h1>Reserva tu <span>Mesa</span></h1>
        <p>Asegura tu lugar en SOHO PUB</p>
      </div>

      {exito ? (
        <div className="exito-msg">
          <h2>✅ ¡Reserva enviada!</h2>
          <p>Nos pondremos en contacto contigo para confirmar.</p>
          <button onClick={() => setExito(false)}>Hacer otra reserva</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="reserva-form">
          <div className="form-row">
            <input placeholder="Nombre completo *" value={form.nombre}
              onChange={e => setForm({ ...form, nombre: e.target.value })} required />
            <input type="email" placeholder="Email *" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="form-row">
            <input placeholder="Teléfono *" value={form.telefono}
              onChange={e => setForm({ ...form, telefono: e.target.value })} required />
            <input type="number" min="1" max="20" placeholder="Personas *" value={form.personas}
              onChange={e => setForm({ ...form, personas: parseInt(e.target.value) })} required />
          </div>
          <div className="form-row">
            <input type="date" value={form.fecha}
              onChange={e => setForm({ ...form, fecha: e.target.value })} required />
            <input type="time" value={form.hora}
              onChange={e => setForm({ ...form, hora: e.target.value })} required />
          </div>
          <select value={form.ocasion} onChange={e => setForm({ ...form, ocasion: e.target.value })}>
            <option value="">Ocasión (opcional)</option>
            <option value="cumpleanos">🎂 Cumpleaños</option>
            <option value="aniversario">💑 Aniversario</option>
            <option value="empresarial">💼 Reunión empresarial</option>
            <option value="amigos">👫 Salida con amigos</option>
            <option value="otro">Otro</option>
          </select>
          <textarea placeholder="Mensaje adicional (opcional)" value={form.mensaje}
            onChange={e => setForm({ ...form, mensaje: e.target.value })} rows={3} />
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Enviando...' : '🍹 Confirmar Reserva'}
          </button>
        </form>
      )}
    </main>
  )
}

export default Reservas