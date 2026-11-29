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

  const linkClass = ({ isActive }) =>
    `rounded px-2.5 py-1 whitespace-nowrap ${
      isActive ? 'bg-blue-700 font-medium' : 'hover:bg-blue-700/60'
    }`

  return (
    <div className="min-h-screen bg-[#eef1f5]">
      <header className="bg-blue-900 px-4 py-3 text-white shadow-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-lg font-bold tracking-wide">MiniERP</span>
            <nav className="flex flex-wrap gap-1 text-sm">
              <NavLink to="/" end className={linkClass}>
                Inicio
              </NavLink>
              <NavLink to="/productos" className={linkClass}>
                Productos
              </NavLink>
              <NavLink to="/categorias" className={linkClass}>
                Categorías
              </NavLink>
              <NavLink to="/clientes" className={linkClass}>
                Clientes
              </NavLink>
              <NavLink to="/ventas" className={linkClass}>
                Ventas
              </NavLink>
            </nav>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-blue-100 sm:inline">{nombre}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded border border-blue-300/50 px-2.5 py-1 hover:bg-blue-800"
            >
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  )
}
