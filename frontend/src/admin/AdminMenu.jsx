import { useState, useEffect } from 'react'
import api from '../api/axios'

function AdminMenu() {
  const [categorias, setCategorias] = useState([])
  const [form, setForm] = useState({ categoria_id: '', nombre: '', descripcion: '', precio: '', imagen_url: '' })
  const [editando, setEditando] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => { cargar() }, [])

  const cargar = async () => {
    const res = await api.get('/menu')
    setCategorias(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editando) {
        await api.put(`/menu/items/${editando}`, form)
      } else {
        await api.post('/menu/items', form)
      }
      setForm({ categoria_id: '', nombre: '', descripcion: '', precio: '', imagen_url: '' })
      setEditando(null)
      cargar()
    } catch { setError('Error al guardar') }
  }

  const handleEditar = (item, catId) => {
    setEditando(item.id)
    setForm({ categoria_id: catId, nombre: item.nombre, descripcion: item.descripcion, precio: item.precio, imagen_url: item.imagen_url || '' })
  }

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar item?')) return
    await api.delete(`/menu/items/${id}`)
    cargar()
  }

  const toggleDisponible = async (item) => {
    await api.put(`/menu/items/${item.id}`, { ...item, disponible: !item.disponible })
    cargar()
  }

  return (
    <div className="admin-seccion">
      <h2>🍹 Gestión de Menú</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="formulario">
        <select value={form.categoria_id} onChange={e => setForm({ ...form, categoria_id: e.target.value })} required>
          <option value="">Categoría *</option>
          {categorias.map(c => <option key={c.id} value={c.id}>{c.icono} {c.nombre}</option>)}
        </select>
        <input placeholder="Nombre *" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
        <input placeholder="Descripción" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} />
        <input type="number" placeholder="Precio *" value={form.precio} onChange={e => setForm({ ...form, precio: e.target.value })} required />
        <input placeholder="URL imagen (opcional)" value={form.imagen_url} onChange={e => setForm({ ...form, imagen_url: e.target.value })} />
        <button type="submit">{editando ? '💾 Actualizar' : '➕ Agregar'}</button>
        {editando && <button type="button" onClick={() => { setEditando(null); setForm({ categoria_id: '', nombre: '', descripcion: '', precio: '', imagen_url: '' }) }}>Cancelar</button>}
      </form>

      {categorias.map(cat => (
        <div key={cat.id} className="categoria-bloque">
          <h3>{cat.icono} {cat.nombre}</h3>
          <table>
            <thead>
              <tr><th>Nombre</th><th>Descripción</th><th>Precio</th><th>Disponible</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {cat.menu_items?.map(item => (
                <tr key={item.id}>
                  <td>{item.nombre}</td>
                  <td>{item.descripcion}</td>
                  <td>${item.precio?.toLocaleString()}</td>
                  <td>
                    <button onClick={() => toggleDisponible(item)}>
                      {item.disponible ? '✅' : '❌'}
                    </button>
                  </td>
                  <td>
                    <button onClick={() => handleEditar(item, cat.id)}>✏️</button>
                    <button onClick={() => handleEliminar(item.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  )
}

export default AdminMenu