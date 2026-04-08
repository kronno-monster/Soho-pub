import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminMenu from './AdminMenu'
import AdminReservas from './AdminReservas'

function Dashboard() {
  const [seccion, setSeccion] = useState('reservas')
  const navigate = useNavigate()

  useEffect(() => {
    if (!localStorage.getItem('soho_admin')) navigate('/soho-admin')
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('soho_admin')
    navigate('/soho-admin')
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>SOHO <span>ADMIN</span></h2>
        <nav>
          <button onClick={() => setSeccion('reservas')} className={seccion === 'reservas' ? 'activo' : ''}>
            📅 Reservas
          </button>
          <button onClick={() => setSeccion('menu')} className={seccion === 'menu' ? 'activo' : ''}>
            🍹 Menú
          </button>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>🚪 Cerrar sesión</button>
      </aside>
      <main className="dashboard-content">
        {seccion === 'reservas' && <AdminReservas />}
        {seccion === 'menu' && <AdminMenu />}
      </main>
    </div>
  )
}

export default Dashboard