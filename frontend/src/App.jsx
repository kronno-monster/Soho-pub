import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Reservas from './pages/Reservas'
import Galeria from './pages/Galeria'
import Nosotros from './pages/Nosotros'
import Contacto from './pages/Contacto'
import Login from './admin/Login'
import Dashboard from './admin/Dashboard'
import './App.css'

function App() {
  return (
    <>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
        <Route path="/menu" element={<><Navbar /><Menu /><Footer /></>} />
        <Route path="/reservas" element={<><Navbar /><Reservas /><Footer /></>} />
        <Route path="/galeria" element={<><Navbar /><Galeria /><Footer /></>} />
        <Route path="/nosotros" element={<><Navbar /><Nosotros /><Footer /></>} />
        <Route path="/contacto" element={<><Navbar /><Contacto /><Footer /></>} />

        {/* Rutas admin */}
        <Route path="/soho-admin" element={<Login />} />
        <Route path="/soho-admin/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default App