import { useEffect, useState } from 'react'
import {
  createProduct,
  deleteProduct,
  listCategories,
  listProducts,
  updateProduct,
} from '../api/products'

const formVacio = {
  name: '',
  description: '',
  sku: '',
  category: '',
  price: '',
  cost_price: '',
  stock_quantity: '',
  min_stock_level: '10',
  max_stock_level: '500',
}

const inputClass =
  'mb-3 w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600'

export default function Products() {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')
  const [errorForm, setErrorForm] = useState('')
  const [mostrarForm, setMostrarForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(formVacio)

  async function cargar() {
    setCargando(true)
    setError('')
    try {
      const [lista, cats] = await Promise.all([listProducts(), listCategories()])
      setProductos(lista)
      setCategorias(cats)
    } catch (err) {
      setError('No se pudieron cargar los productos')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargar()
  }, [])

  function nuevo() {
    setEditId(null)
    setForm({
      ...formVacio,
      category: categorias[0]?.id ? String(categorias[0].id) : '',
    })
    setErrorForm('')
    setMostrarForm(true)
  }

  function editar(p) {
    setEditId(p.id)
    setForm({
      name: p.name || '',
      description: p.description || '',
      sku: p.sku || '',
      category: String(p.category?.id ?? p.category ?? ''),
      price: String(p.price ?? ''),
      cost_price: String(p.cost_price ?? ''),
      stock_quantity: String(p.stock_quantity ?? ''),
      min_stock_level: String(p.min_stock_level ?? 10),
      max_stock_level: String(p.max_stock_level ?? 500),
    })
    setErrorForm('')
    setMostrarForm(true)
  }

  function cerrarForm() {
    setMostrarForm(false)
    setEditId(null)
    setForm(formVacio)
    setErrorForm('')
  }

  function onChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function guardar(e) {
    e.preventDefault()
    setGuardando(true)
    setErrorForm('')

    const body = {
      name: form.name.trim(),
      description: form.description.trim(),
      sku: form.sku.trim(),
      category: Number(form.category),
      price: form.price,
      cost_price: form.cost_price,
      stock_quantity: Number(form.stock_quantity),
      min_stock_level: Number(form.min_stock_level),
      max_stock_level: Number(form.max_stock_level),
    }

    try {
      if (editId) {
        await updateProduct(editId, body)
      } else {
        await createProduct(body)
      }
      cerrarForm()
      await cargar()
    } catch (err) {
      const data = err.response?.data
      setErrorForm(
        typeof data === 'string' ? data : data?.detail || 'Error al guardar'
      )
    } finally {
      setGuardando(false)
    }
  }

  async function eliminar(p) {
    if (!window.confirm(`Eliminar "${p.name}"?`)) return
    try {
      await deleteProduct(p.id)
      await cargar()
    } catch (err) {
      setError('No se pudo eliminar')
    }
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-blue-900">Productos</h2>
          <p className="mt-0.5 text-sm text-gray-500">
            {productos.length} registrado{productos.length === 1 ? '' : 's'}
          </p>
        </div>
        <button
          type="button"
          onClick={nuevo}
          className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          + Agregar
        </button>
      </div>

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
                <th className="px-3 py-2.5 font-semibold">Nombre</th>
                <th className="px-3 py-2.5 font-semibold">SKU</th>
                <th className="px-3 py-2.5 font-semibold">Precio</th>
                <th className="px-3 py-2.5 font-semibold">Stock</th>
                <th className="px-3 py-2.5 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-3 py-8 text-center text-gray-500">
                    No hay productos. Agregá uno con el botón de arriba.
                  </td>
                </tr>
              ) : (
                productos.map((p) => (
                  <tr key={p.id} className="border-t border-gray-200 hover:bg-blue-50/40">
                    <td className="px-3 py-2.5 font-medium">{p.name}</td>
                    <td className="px-3 py-2.5 text-gray-600">{p.sku}</td>
                    <td className="px-3 py-2.5">{p.price}</td>
                    <td className="px-3 py-2.5">{p.stock_quantity}</td>
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => editar(p)}
                        className="mr-2 rounded border border-blue-300 px-2 py-1 text-xs text-blue-800 hover:bg-blue-50"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => eliminar(p)}
                        className="rounded border border-red-300 px-2 py-1 text-xs text-red-700 hover:bg-red-50"
                      >
                        Borrar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {mostrarForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={guardar}
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg border border-gray-300 bg-white p-5 shadow-lg"
          >
            <h3 className="mb-4 text-lg font-bold text-blue-900">
              {editId ? 'Editar producto' : 'Nuevo producto'}
            </h3>

            <label className="mb-1 block text-sm font-medium">Nombre</label>
            <input
              name="name"
              required
              value={form.name}
              onChange={onChange}
              className={inputClass}
            />

            <label className="mb-1 block text-sm font-medium">SKU</label>
            <input
              name="sku"
              required
              value={form.sku}
              onChange={onChange}
              className={inputClass}
            />

            <label className="mb-1 block text-sm font-medium">Categoría</label>
            <select
              name="category"
              required
              value={form.category}
              onChange={onChange}
              className={inputClass}
            >
              <option value="">Elegir...</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <label className="mb-1 block text-sm font-medium">Descripción</label>
            <textarea
              name="description"
              rows={2}
              value={form.description}
              onChange={onChange}
              className={inputClass}
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-sm font-medium">Precio</label>
                <input
                  name="price"
                  type="number"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Costo</label>
                <input
                  name="cost_price"
                  type="number"
                  step="0.01"
                  required
                  value={form.cost_price}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Stock</label>
                <input
                  name="stock_quantity"
                  type="number"
                  required
                  value={form.stock_quantity}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Stock min</label>
                <input
                  name="min_stock_level"
                  type="number"
                  required
                  value={form.min_stock_level}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Stock max</label>
                <input
                  name="max_stock_level"
                  type="number"
                  required
                  value={form.max_stock_level}
                  onChange={onChange}
                  className={inputClass}
                />
              </div>
            </div>

            {errorForm && (
              <p className="mb-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {errorForm}
              </p>
            )}

            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={cerrarForm}
                className="rounded border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={guardando}
                className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50"
              >
                {guardando ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
