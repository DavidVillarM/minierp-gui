import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  const nombre = user?.first_name || user?.email || 'Usuario'

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex items-center justify-between border-b border-gray-300 bg-blue-800 px-4 py-3 text-white">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold">MiniERP</span>
          <nav className="flex gap-4 text-sm">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'underline' : 'hover:underline'
              }
            >
              Inicio
            </NavLink>
            <NavLink
              to="/productos"
              className={({ isActive }) =>
                isActive ? 'underline' : 'hover:underline'
              }
            >
              Productos
            </NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span>{nombre}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="border border-white/40 px-2 py-1 hover:bg-blue-700"
          >
            Salir
          </button>
        </div>
      </header>

      <main className="p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  )
}