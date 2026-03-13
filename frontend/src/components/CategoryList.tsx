import type { CostCategory } from '../api'

interface Props {
  categories: CostCategory[]
  onEdit: (cat: CostCategory) => void
  onDelete: (id: number) => void
}

export default function CategoryList({ categories, onEdit, onDelete }: Props) {
  if (categories.length === 0) {
    return <p className="text-gray-500 text-center py-8">No categories yet. Add one above!</p>
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Name</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Valid From</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Valid To</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Status</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {categories.map(cat => {
            const isActive = !cat.valid_to || new Date(cat.valid_to) >= new Date()
            return (
              <tr key={cat.id} className={`hover:bg-gray-50 transition-colors ${!isActive ? 'opacity-50' : ''}`}>
                <td className="px-4 py-3 text-sm font-medium">{cat.type}</td>
                <td className="px-4 py-3 text-sm">{cat.valid_from}</td>
                <td className="px-4 py-3 text-sm">{cat.valid_to || '—'}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-right">
                  <button onClick={() => onEdit(cat)} className="text-indigo-600 hover:text-indigo-800 mr-3">Edit</button>
                  <button onClick={() => onDelete(cat.id)} className="text-red-600 hover:text-red-800">Delete</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
