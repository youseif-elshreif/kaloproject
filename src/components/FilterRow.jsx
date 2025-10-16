// FilterRow Component
// Individual table row with actions

import { FiEye, FiEdit, FiTrash2 } from "react-icons/fi";

export default function FilterRow({ item, onView, onEdit, onDelete }) {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
      <td className="py-3 px-4">
        <span className="font-medium text-gray-900">{item.name}</span>
      </td>
      <td className="py-3 px-4">
        <span className="text-gray-600 font-mono text-sm">{item.code}</span>
      </td>
      <td className="py-3 px-4">
        <span
          className={`badge ${
            item.type === "Filter" ? "badge-filter" : "badge-equipment"
          }`}
        >
          {item.type}
        </span>
      </td>
      <td className="py-3 px-4">
        <span className="text-gray-600 text-sm line-clamp-2">
          {item.notes || "-"}
        </span>
      </td>
      <td className="py-3 px-4">
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => onView(item)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            aria-label={`View ${item.name}`}
            title="View details"
          >
            <FiEye size={18} />
          </button>
          <button
            onClick={() => onEdit(item)}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
            aria-label={`Edit ${item.name}`}
            title="Edit"
          >
            <FiEdit size={18} />
          </button>
          <button
            onClick={() => onDelete(item)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            aria-label={`Delete ${item.name}`}
            title="Delete"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
}
