import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const linkClass = ({ isActive }) =>
  `block rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-teal-700 text-white'
      : 'text-slate-200 hover:bg-slate-700 hover:text-white'
  }`

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  const displayName =
    user?.first_name || user?.email || user?.username || 'Usuario'

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="flex w-60 flex-col bg-slate-900 text-white">
        <div className="border-b border-slate-700 px-4 py-5">
          <h1 className="text-lg font-semibold tracking-wide">MiniERP</h1>
          <p className="mt-1 text-xs text-slate-400">Inventario</p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          <NavLink to="/" end className={linkClass}>
            Inicio
          </NavLink>
          <NavLink to="/productos" className={linkClass}>
            Productos
          </NavLink>
        </nav>

        <div className="border-t border-slate-700 px-4 py-4">
          <p className="truncate text-sm text-slate-300">{displayName}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 w-full rounded-md bg-slate-700 px-3 py-2 text-sm font-medium text-white hover:bg-slate-600"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}
