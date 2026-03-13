import type { Cost } from '../api'

interface Props {
  costs: Cost[]
  onEdit: (cost: Cost) => void
  onDelete: (id: number) => void
}

const currencyColors: Record<string, string> = {
  HUF: 'bg-green-100 text-green-800',
  EUR: 'bg-blue-100 text-blue-800',
  USD: 'bg-yellow-100 text-yellow-800',
}

export default function CostList({ costs, onEdit, onDelete }: Props) {
  if (costs.length === 0) {
    return <p className="text-gray-500 text-center py-8">No costs yet. Add one above!</p>
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Date</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Category</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600 text-right">Amount</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Currency</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600">Description</th>
            <th className="px-4 py-3 text-sm font-medium text-gray-600 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {costs.map(cost => (
            <tr key={cost.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-sm">{cost.cost_date}</td>
              <td className="px-4 py-3 text-sm font-medium">{cost.category_name}</td>
              <td className="px-4 py-3 text-sm text-right font-mono">
                {Number(cost.amount).toLocaleString('hu-HU', { minimumFractionDigits: 2 })}
              </td>
              <td className="px-4 py-3 text-sm">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${currencyColors[cost.currency]}`}>
                  {cost.currency}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">{cost.description}</td>
              <td className="px-4 py-3 text-sm text-right">
                <button onClick={() => onEdit(cost)} className="text-indigo-600 hover:text-indigo-800 mr-3">Edit</button>
                <button onClick={() => onDelete(cost.id)} className="text-red-600 hover:text-red-800">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
