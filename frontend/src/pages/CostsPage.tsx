import { useState, useEffect } from 'react'
import { api, type Cost } from '../api'
import CostForm from '../components/CostForm'
import CostList from '../components/CostList'

export default function CostsPage() {
  const [costs, setCosts] = useState<Cost[]>([])
  const [editing, setEditing] = useState<Cost | null>(null)

  const load = () => { api.costs.list().then(setCosts) }

  useEffect(load, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this cost?')) return
    await api.costs.delete(id)
    load()
  }

  return (
    <>
      <CostForm editing={editing} onSaved={() => { setEditing(null); load() }} onCancel={() => setEditing(null)} />
      <CostList costs={costs} onEdit={setEditing} onDelete={handleDelete} />
    </>
  )
}
