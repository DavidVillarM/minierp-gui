import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  const name = user?.first_name || user?.email || 'usuario'

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="text-2xl font-bold text-slate-900">Bienvenido, {name}</h2>
      <p className="mt-2 text-slate-600">
        Interfaz gráfica para el servicio MiniERP. Desde aquí podés administrar el
        módulo de productos e inventario.
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800">Módulo disponible</h3>
        <p className="mt-2 text-sm text-slate-600">
          Crear, listar, editar y eliminar productos conectados a la API de producción.
        </p>
        <Link
          to="/productos"
          className="mt-4 inline-block rounded-md bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
        >
          Ir a Productos
        </Link>
      </div>
    </div>
  )
}
