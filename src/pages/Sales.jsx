import { useEffect, useState } from 'react'
import { listOrders } from '../api/sales'

export default function Sales() {
  const [ordenes, setOrdenes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function cargar() {
      setCargando(true)
      setError('')
      try {
        const data = await listOrders()
        setOrdenes(data)
      } catch {
        setError('No se pudieron cargar las ventas')
      } finally {
        setCargando(false)
      }
    }
    cargar()
  }, [])

  function clienteNombre(o) {
    if (o.customer_name) return o.customer_name
    if (o.customer && typeof o.customer === 'object') {
      return o.customer.name || o.customer.email || o.customer.id
    }
    return o.customer ?? '-'
  }

  return (
    <div>
      <h2 className="mb-1 text-xl font-bold text-blue-900">Ventas</h2>
      <p className="mb-4 text-sm text-gray-500">
        Solo consulta (GET). {ordenes.length} orden
        {ordenes.length === 1 ? '' : 'es'}.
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
                <th className="px-3 py-2.5 font-semibold">Nro</th>
                <th className="px-3 py-2.5 font-semibold">Cliente</th>
                <th className="px-3 py-2.5 font-semibold">Fecha</th>
                <th className="px-3 py-2.5 font-semibold">Estado</th>
                <th className="px-3 py-2.5 font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {ordenes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-3 py-8 text-center text-gray-500">
                    No hay órdenes de venta
                  </td>
                </tr>
              ) : (
                ordenes.map((o) => (
                  <tr key={o.id} className="border-t border-gray-200 hover:bg-blue-50/40">
                    <td className="px-3 py-2.5 font-medium">
                      {o.order_number || o.id}
                    </td>
                    <td className="px-3 py-2.5">{clienteNombre(o)}</td>
                    <td className="px-3 py-2.5">{o.order_date || '-'}</td>
                    <td className="px-3 py-2.5">
                      {o.status_display || o.status || '-'}
                    </td>
                    <td className="px-3 py-2.5">{o.total_amount ?? '-'}</td>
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
