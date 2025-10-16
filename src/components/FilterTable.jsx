// FilterTable Component
// Responsive table displaying all filters

import FilterRow from "./FilterRow";

export default function FilterTable({ data, onView, onEdit, onDelete }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No filters found</p>
        <p className="text-gray-400 text-sm mt-2">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Name
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Code
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Type
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Notes
            </th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <FilterRow
              key={item.id}
              item={item}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
