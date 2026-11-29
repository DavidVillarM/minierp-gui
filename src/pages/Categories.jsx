import { useEffect, useState } from 'react'
import { listCategories } from '../api/categories'

export default function Categories() {
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function cargar() {
      setCargando(true)
      setError('')
      try {
        const data = await listCategories()
        setCategorias(data)
      } catch {
        setError('No se pudieron cargar las categorías')
      } finally {
        setCargando(false)
      }
    }
    cargar()
  }, [])

  return (
    <div>
      <h2 className="mb-1 text-xl font-bold text-blue-900">Categorías</h2>
      <p className="mb-4 text-sm text-gray-500">
        Solo consulta (GET). {categorias.length} categor
        {categorias.length === 1 ? 'ía' : 'ías'}.
      </p>

      {error && (
        <p className="mb-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {cargando ? (
        <p className="text-sm text-gray-600">Cargando...</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-300 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-3 py-2.5 font-semibold">ID</th>
                <th className="px-3 py-2.5 font-semibold">Nombre</th>
                <th className="px-3 py-2.5 font-semibold">Descripción</th>
              </tr>
            </thead>
            <tbody>
              {categorias.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-3 py-8 text-center text-gray-500">
                    No hay categorías
                  </td>
                </tr>
              ) : (
                categorias.map((c) => (
                  <tr key={c.id} className="border-t border-gray-200 hover:bg-blue-50/40">
                    <td className="px-3 py-2.5">{c.id}</td>
                    <td className="px-3 py-2.5 font-medium">{c.name}</td>
                    <td className="px-3 py-2.5 text-gray-600">
                      {c.description || '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
