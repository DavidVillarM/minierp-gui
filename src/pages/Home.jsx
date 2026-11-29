import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  const nombre = user?.first_name || user?.email || ''

  return (
    <div>
      <h2 className="text-xl font-bold">Inicio</h2>
      <p className="mt-2 text-sm text-gray-700">
        Hola {nombre}. Sesión iniciada correctamente.
      </p>
      <p className="mt-4 text-sm text-gray-500">
        (El módulo de productos se agrega en la siguiente parte.)
      </p>
    </div>
  )
}
