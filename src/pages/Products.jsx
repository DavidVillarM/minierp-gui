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
        typeof data === 'string'
          ? data
          : data?.detail || 'Error al guardar'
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
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold">Productos</h2>
        <button
          type="button"
          onClick={nuevo}
          className="bg-blue-700 px-3 py-1.5 text-sm text-white hover:bg-blue-800"
        >
          + Agregar
        </button>
      </div>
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
                <th className="border-b border-gray-400 px-2 py-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-2 py-4 text-center text-gray-500">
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
                    <td className="border-b border-gray-200 px-2 py-2">
                      <button
                        type="button"
                        onClick={() => editar(p)}
                        className="mr-2 text-blue-700 underline"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => eliminar(p)}
                        className="text-red-700 underline"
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
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={guardar}
            className="max-h-[90vh] w-full max-w-md overflow-y-auto border border-gray-500 bg-white p-4"
          >
            <h3 className="mb-3 font-bold">
              {editId ? 'Editar producto' : 'Nuevo producto'}
            </h3>
            <label className="mb-1 block text-sm">Nombre</label>
            <input
              name="name"
              required
              value={form.name}
              onChange={onChange}
              className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
            />
            <label className="mb-1 block text-sm">SKU</label>
            <input
              name="sku"
              required
              value={form.sku}
              onChange={onChange}
              className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
            />
            <label className="mb-1 block text-sm">Categoría</label>
            <select
              name="category"
              required
              value={form.category}
              onChange={onChange}
              className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
            >
              <option value="">Elegir...</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <label className="mb-1 block text-sm">Descripción</label>
            <textarea
              name="description"
              rows={2}
              value={form.description}
              onChange={onChange}
              className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-sm">Precio</label>
                <input
                  name="price"
                  type="number"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={onChange}
                  className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm">Costo</label>
                <input
                  name="cost_price"
                  type="number"
                  step="0.01"
                  required
                  value={form.cost_price}
                  onChange={onChange}
                  className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm">Stock</label>
                <input
                  name="stock_quantity"
                  type="number"
                  required
                  value={form.stock_quantity}
                  onChange={onChange}
                  className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm">Stock min</label>
                <input
                  name="min_stock_level"
                  type="number"
                  required
                  value={form.min_stock_level}
                  onChange={onChange}
                  className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm">Stock max</label>
                <input
                  name="max_stock_level"
                  type="number"
                  required
                  value={form.max_stock_level}
                  onChange={onChange}
                  className="mb-2 w-full border border-gray-400 px-2 py-1.5 text-sm"
                />
              </div>
            </div>
            {errorForm && <p className="mt-2 text-sm text-red-600">{errorForm}</p>}
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={cerrarForm}
                className="border border-gray-400 px-3 py-1.5 text-sm"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={guardando}
                className="bg-blue-700 px-3 py-1.5 text-sm text-white disabled:opacity-50"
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