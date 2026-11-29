import { useEffect, useState } from 'react'
import { listProducts } from '../api/products'

export default function Products() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function cargar() {
      setCargando(true)
      setError('')
      try {
        const data = await listProducts()
        setProductos(data)
      } catch (err) {
        setError('No se pudieron cargar los productos')
      } finally {
        setCargando(false)
      }
    }
    cargar()
  }, [])

  return (
    <div>
      <h2 className="mb-4 text-xl font-bold">Productos</h2>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

      {cargando ? (
        <p className="text-sm">Cargando...</p>
      ) : (
        <div className="overflow-x-auto border border-gray-400 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="border-b border-gray-400 px-2 py-2">Nombre</th>
                <th className="border-b border-gray-400 px-2 py-2">SKU</th>
                <th className="border-b border-gray-400 px-2 py-2">Precio</th>
                <th className="border-b border-gray-400 px-2 py-2">Stock</th>
              </tr>
            </thead>
            <tbody>
              {productos.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-2 py-4 text-center text-gray-500">
                    No hay productos
                  </td>
                </tr>
              ) : (
                productos.map((p) => (
                  <tr key={p.id} className="odd:bg-white even:bg-gray-50">
                    <td className="border-b border-gray-200 px-2 py-2">{p.name}</td>
                    <td className="border-b border-gray-200 px-2 py-2">{p.sku}</td>
                    <td className="border-b border-gray-200 px-2 py-2">{p.price}</td>
                    <td className="border-b border-gray-200 px-2 py-2">{p.stock_quantity}</td>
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