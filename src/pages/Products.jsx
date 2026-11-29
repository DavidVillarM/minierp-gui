import { useEffect, useState } from 'react'
import {
  createProduct,
  deleteProduct,
  listCategories,
  listProducts,
  updateProduct,
} from '../api/products'

const emptyForm = {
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

function getErrorMessage(err) {
  const data = err.response?.data
  if (!data) return err.message || 'Ocurrió un error'
  if (typeof data === 'string') return data
  if (data.detail) return data.detail
  if (typeof data === 'object') {
    return Object.entries(data)
      .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
      .join(' | ')
  }
  return 'Ocurrió un error'
}

export default function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  async function loadData() {
    setLoading(true)
    setError('')
    try {
      const [productsData, categoriesData] = await Promise.all([
        listProducts(),
        listCategories(),
      ])
      setProducts(productsData)
      setCategories(categoriesData)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  function openCreate() {
    setEditingId(null)
    setForm({
      ...emptyForm,
      category: categories[0]?.id ? String(categories[0].id) : '',
    })
    setFormError('')
    setShowForm(true)
  }

  function openEdit(product) {
    setEditingId(product.id)
    setForm({
      name: product.name ?? '',
      description: product.description ?? '',
      sku: product.sku ?? '',
      category: String(product.category?.id ?? product.category ?? ''),
      price: String(product.price ?? ''),
      cost_price: String(product.cost_price ?? ''),
      stock_quantity: String(product.stock_quantity ?? ''),
      min_stock_level: String(product.min_stock_level ?? 10),
      max_stock_level: String(product.max_stock_level ?? 500),
    })
    setFormError('')
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setFormError('')

    const payload = {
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
      if (editingId) {
        await updateProduct(editingId, payload)
      } else {
        await createProduct(payload)
      }
      closeForm()
      await loadData()
    } catch (err) {
      setFormError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(product) {
    const confirmed = window.confirm(`¿Eliminar el producto "${product.name}"?`)
    if (!confirmed) return

    try {
      await deleteProduct(product.id)
      await loadData()
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  function categoryName(product) {
    if (product.category_name) return product.category_name
    if (product.category && typeof product.category === 'object') {
      return product.category.name
    }
    const found = categories.find((c) => c.id === product.category)
    return found?.name || product.category || '—'
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Productos</h2>
          <p className="mt-1 text-sm text-slate-600">
            Gestión de inventario conectada a la API MiniERP
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Nuevo producto
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-slate-600">Cargando productos...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Nombre</th>
                <th className="px-4 py-3 font-semibold">SKU</th>
                <th className="px-4 py-3 font-semibold">Categoría</th>
                <th className="px-4 py-3 font-semibold">Precio</th>
                <th className="px-4 py-3 font-semibold">Stock</th>
                <th className="px-4 py-3 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No hay productos registrados.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {product.name}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{product.sku}</td>
                    <td className="px-4 py-3 text-slate-600">{categoryName(product)}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {product.price != null ? `Gs. ${product.price}` : '—'}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {product.stock_quantity ?? '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(product)}
                          className="rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(product)}
                          className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900">
              {editingId ? 'Editar producto' : 'Nuevo producto'}
            </h3>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <Field label="Nombre" name="name" value={form.name} onChange={handleChange} required />
              <Field label="SKU" name="sku" value={form.sku} onChange={handleChange} required />
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Categoría
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
                >
                  <option value="">Seleccionar...</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Descripción
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Precio" name="price" type="number" step="0.01" value={form.price} onChange={handleChange} required />
                <Field label="Costo" name="cost_price" type="number" step="0.01" value={form.cost_price} onChange={handleChange} required />
                <Field label="Stock" name="stock_quantity" type="number" value={form.stock_quantity} onChange={handleChange} required />
                <Field label="Stock mínimo" name="min_stock_level" type="number" value={form.min_stock_level} onChange={handleChange} required />
                <Field label="Stock máximo" name="max_stock_level" type="number" value={form.max_stock_level} onChange={handleChange} required />
              </div>

              {formError && (
                <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {formError}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
                >
                  {saving ? 'Guardando...' : editingId ? 'Guardar cambios' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, name, value, onChange, type = 'text', required = false, step }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        step={step}
        required={required}
        value={value}
        onChange={onChange}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
      />
    </div>
  )
}
