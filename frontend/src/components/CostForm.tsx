import { useState, useEffect, useRef } from 'react'
import { api, type CostCategory, type Cost } from '../api'

interface Props {
  editing: Cost | null
  onSaved: () => void
  onCancel: () => void
}

const currencyColors: Record<string, string> = {
  HUF: 'bg-green-100 text-green-800',
  EUR: 'bg-blue-100 text-blue-800',
  USD: 'bg-yellow-100 text-yellow-800',
}

export default function CostForm({ editing, onSaved, onCancel }: Props) {
  const [categories, setCategories] = useState<CostCategory[]>([])
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<'EUR' | 'USD' | 'HUF'>('HUF')
  const [categoryId, setCategoryId] = useState<number | ''>('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [description, setDescription] = useState('')
  const amountRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    api.categories.list().then(setCategories)
  }, [])

  useEffect(() => {
    if (editing) {
      setAmount(editing.amount)
      setCurrency(editing.currency)
      setCategoryId(editing.cost_category)
      setDate(editing.cost_date)
      setDescription(editing.description)
    } else {
      setAmount('')
      setCurrency('HUF')
      setCategoryId('')
      setDate(new Date().toISOString().slice(0, 10))
      setDescription('')
    }
    amountRef.current?.focus()
  }, [editing])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const data = {
      amount,
      currency,
      cost_category: categoryId as number,
      cost_date: date,
      description,
    }
    if (editing) {
      await api.costs.update(editing.id, data)
    } else {
      await api.costs.create(data)
    }
    onSaved()
    if (!editing) {
      setAmount('')
      setDescription('')
      amountRef.current?.focus()
    }
  }

  const today = new Date().toISOString().slice(0, 10)
  const activeCategories = categories.filter(c => !c.valid_to || c.valid_to >= today)

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-6">
      <h2 className="text-lg font-semibold mb-4">{editing ? 'Edit Cost' : 'Add Cost'}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <input
          ref={amountRef}
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        <select
          value={currency}
          onChange={e => setCurrency(e.target.value as 'EUR' | 'USD' | 'HUF')}
          className={`border border-gray-300 rounded-lg px-3 py-2 font-medium ${currencyColors[currency]}`}
        >
          <option value="HUF">HUF</option>
          <option value="EUR">EUR</option>
          <option value="USD">USD</option>
        </select>
        <select
          value={categoryId}
          onChange={e => setCategoryId(Number(e.target.value))}
          required
          className="border border-gray-300 rounded-lg px-3 py-2"
        >
          <option value="">Category...</option>
          {activeCategories.map(c => (
            <option key={c.id} value={c.id}>{c.type}</option>
          ))}
        </select>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
          className="border border-gray-300 rounded-lg px-3 py-2"
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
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
