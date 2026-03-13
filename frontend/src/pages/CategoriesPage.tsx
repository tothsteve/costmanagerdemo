import { useState, useEffect } from 'react'
import { api, type CostCategory } from '../api'
import CategoryForm from '../components/CategoryForm'
import CategoryList from '../components/CategoryList'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<CostCategory[]>([])
  const [editing, setEditing] = useState<CostCategory | null>(null)

  const load = () => { api.categories.list().then(setCategories) }

  useEffect(load, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this category?')) return
    await api.categories.delete(id)
    load()
  }

  return (
    <>
      <CategoryForm editing={editing} onSaved={() => { setEditing(null); load() }} onCancel={() => setEditing(null)} />
      <CategoryList categories={categories} onEdit={setEditing} onDelete={handleDelete} />
    </>
  )
}
