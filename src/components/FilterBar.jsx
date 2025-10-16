// FilterBar Component
// Search input, type filter, and Add button

import { FiSearch, FiPlus } from "react-icons/fi";

export default function FilterBar({
  searchTerm,
  setSearchTerm,
  selectedTypes,
  setSelectedTypes,
  onAdd,
}) {
  const types = ["Filter", "Equipment"];

  const toggleType = (type) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  return (
    <div className="mb-6 space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        {/* Search Input */}
        <div className="flex-1 relative">
          <FiSearch
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition"
          />
        </div>

        {/* Type Filter */}
        <div className="flex gap-2">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => toggleType(type)}
              className={`px-4 py-2.5 rounded-lg font-medium transition ${
                selectedTypes.includes(type)
                  ? "bg-primary text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Add Button */}
        <button
          onClick={onAdd}
          className="bg-accent text-white px-6 py-2.5 rounded-lg font-medium hover:bg-opacity-90 shadow-md hover:shadow-lg transition flex items-center gap-2 justify-center"
          aria-label="Add new filter"
        >
          <FiPlus size={20} />
          <span>Add New</span>
        </button>
      </div>

      {/* Active filters indicator */}
      {(searchTerm || selectedTypes.length > 0) && (
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-medium">Active filters:</span>
          {searchTerm && (
            <span className="bg-gray-100 px-3 py-1 rounded-full">
              Search: "{searchTerm}"
            </span>
          )}
          {selectedTypes.map((type) => (
            <span
              key={type}
              className="bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-full"
            >
              Type: {type}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
