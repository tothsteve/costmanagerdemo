import { useState, useEffect, useRef } from 'react'
import type { CostCategory } from '../api'
import { api } from '../api'

interface Props {
  editing: CostCategory | null
  onSaved: () => void
  onCancel: () => void
}

export default function CategoryForm({ editing, onSaved, onCancel }: Props) {
  const [type, setType] = useState('')
  const [validFrom, setValidFrom] = useState(new Date().toISOString().slice(0, 10))
  const [validTo, setValidTo] = useState('')
  const typeRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) {
      setType(editing.type)
      setValidFrom(editing.valid_from)
      setValidTo(editing.valid_to || '')
    } else {
      setType('')
      setValidFrom(new Date().toISOString().slice(0, 10))
      setValidTo('')
    }
    typeRef.current?.focus()
  }, [editing])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const data = {
      type,
      valid_from: validFrom,
      valid_to: validTo || null,
    }
    if (editing) {
      await api.categories.update(editing.id, data)
    } else {
      await api.categories.create(data)
    }
    onSaved()
    if (!editing) {
      setType('')
      setValidTo('')
      typeRef.current?.focus()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-6">
      <h2 className="text-lg font-semibold mb-4">{editing ? 'Edit Category' : 'Add Category'}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input
          ref={typeRef}
          type="text"
          placeholder="Category name"
          value={type}
          onChange={e => setType(e.target.value)}
          required
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        <input
          type="date"
          value={validFrom}
          onChange={e => setValidFrom(e.target.value)}
          required
          className="border border-gray-300 rounded-lg px-3 py-2"
        />
        <input
          type="date"
          value={validTo}
          onChange={e => setValidTo(e.target.value)}
          placeholder="Valid to (optional)"
          className="border border-gray-300 rounded-lg px-3 py-2"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-indigo-600 text-white rounded-lg px-4 py-2 font-medium hover:bg-indigo-700 transition-colors"
          >
            {editing ? 'Update' : 'Add'}
          </button>
          {editing && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  )
}
