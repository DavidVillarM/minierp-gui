import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  const nombre = user?.first_name || user?.email || ''

  return (
    <div className="rounded-lg border border-gray-300 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-blue-900">Inicio</h2>
      <p className="mt-2 text-sm text-gray-700">
        Hola {nombre}. Sesión iniciada correctamente.
      </p>

      <ul className="mt-5 space-y-2 text-sm">
        <li>
          <Link to="/productos" className="text-blue-700 hover:underline">
            Productos (CRUD)
          </Link>
        </li>
        <li>
          <Link to="/categorias" className="text-blue-700 hover:underline">
            Categorías (solo ver)
          </Link>
        </li>
        <li>
          <Link to="/clientes" className="text-blue-700 hover:underline">
            Clientes (solo ver)
          </Link>
        </li>
        <li>
          <Link to="/ventas" className="text-blue-700 hover:underline">
            Ventas (solo ver)
          </Link>
        </li>
      </ul>
    </div>
  )
}
