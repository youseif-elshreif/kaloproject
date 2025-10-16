"use client";

// Main Dashboard Page - App Router
// This is the main entry point for the filters dashboard
import { useEffect, useState } from "react";
import { FiFilter } from "react-icons/fi";
import FilterBar from "@/components/FilterBar";
import FilterTable from "@/components/FilterTable";
import AddEditModal from "@/components/modals/AddEditModal";
import DetailsModal from "@/components/modals/DetailsModal";
import ConfirmDelete from "@/components/modals/ConfirmDelete";
import {
  loadSeedIfNeeded,
  getAllFilters,
  addFilter,
  updateFilter,
  deleteFilter,
} from "@/lib/storage";

type FilterItem = {
  id: string;
  name: string;
  code: string;
  type: "Filter" | "Equipment";
  notes?: string;
  attributes: Record<string, string>;
  images: string[];
};

export default function Home() {
  const [filters, setFilters] = useState<FilterItem[]>([]);
  const [filteredData, setFilteredData] = useState<FilterItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  // Modals state
  const [showAddEdit, setShowAddEdit] = useState<boolean>(false);
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const [showDelete, setShowDelete] = useState<boolean>(false);
  const [currentItem, setCurrentItem] = useState<FilterItem | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Load data on mount
  useEffect(() => {
    const initData = async () => {
      await loadSeedIfNeeded();
      const data = getAllFilters();
      setFilters(data);
      setFilteredData(data);
    };
    initData();
  }, []);

  // Filter logic
  useEffect(() => {
    let result = filters;

    // Search filter
    if (searchTerm) {
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Type filter
    if (selectedTypes.length > 0) {
      result = result.filter((item) => selectedTypes.includes(item.type));
    }

    setFilteredData(result);
  }, [searchTerm, selectedTypes, filters]);

  // Handlers
  const handleAdd = () => {
    setIsEditing(false);
    setCurrentItem(null);
    setShowAddEdit(true);
  };

  const handleEdit = (item: FilterItem) => {
    setIsEditing(true);
    setCurrentItem(item);
    setShowAddEdit(true);
  };

  const handleView = (item: FilterItem) => {
    setCurrentItem(item);
    setShowDetails(true);
  };

  const handleDeleteClick = (item: FilterItem) => {
    setCurrentItem(item);
    setShowDelete(true);
  };

  const handleSave = (item: FilterItem) => {
    if (isEditing) {
      updateFilter(item.id, item);
    } else {
      addFilter(item);
    }
    setFilters(getAllFilters());
    setShowAddEdit(false);
  };

  const handleConfirmDelete = () => {
    if (currentItem) {
      deleteFilter(currentItem.id);
      setFilters(getAllFilters());
      setShowDelete(false);
      setCurrentItem(null);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-primary text-white p-3 rounded-lg">
              <FiFilter size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-primary">Kalo Filters</h1>
              <p className="text-gray-500">Dashboard &amp; Management System</p>
            </div>
          </div>
        </header>

        {/* Main Content Card */}
        <div className="glass-card p-6">
          <FilterBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedTypes={selectedTypes}
            setSelectedTypes={setSelectedTypes}
            onAdd={handleAdd}
          />

          <FilterTable
            data={filteredData}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />
        </div>

        {/* Modals */}
        {showAddEdit && (
          <AddEditModal
            item={currentItem}
            isEditing={isEditing}
            onSave={handleSave}
            onClose={() => setShowAddEdit(false)}
          />
        )}

        {showDetails && currentItem && (
          <DetailsModal
            item={currentItem}
            onClose={() => setShowDetails(false)}
          />
        )}

        {showDelete && currentItem && (
          <ConfirmDelete
            item={currentItem}
            onConfirm={handleConfirmDelete}
            onCancel={() => setShowDelete(false)}
          />
        )}
      </div>
    </div>
  );
}
