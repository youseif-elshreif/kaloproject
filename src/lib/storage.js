// Storage Library - localStorage management
// Handles all CRUD operations for filters with fake seed data initially

const STORAGE_KEY = "local_filters_v1";

// Fake seed data (will be used initially until we add seed.json later)
const FAKE_SEED_DATA = [
  {
    id: "f1",
    name: "Air Filter Premium 101",
    code: "AF-101",
    type: "Filter",
    notes: "High-performance air filter for sedans and compact cars",
    attributes: {
      Length: "25 cm",
      "Inner Diameter": "5 cm",
      "Outer Diameter": "8 cm",
      Material: "Synthetic fiber",
    },
    images: [],
  },
  {
    id: "f2",
    name: "Oil Filter Standard 202",
    code: "OF-202",
    type: "Filter",
    notes: "Standard oil filter compatible with most engines",
    attributes: {
      "Thread Size": "M20 x 1.5",
      Height: "10 cm",
      "Filter Media": "Paper",
      "Bypass Valve": "Yes",
    },
    images: [],
  },
  {
    id: "f3",
    name: "Cabin Filter Carbon",
    code: "CF-303",
    type: "Filter",
    notes: "Activated carbon cabin filter - removes odors and pollutants",
    attributes: {
      Dimensions: "24 x 20 x 3 cm",
      "Carbon Type": "Activated",
      "Filtration Level": "99.5%",
    },
    images: [],
  },
  {
    id: "e1",
    name: "Filter Wrench Set",
    code: "EQ-501",
    type: "Equipment",
    notes: "Professional filter wrench set with 5 sizes",
    attributes: {
      Pieces: "5",
      Material: "Chrome vanadium steel",
      Sizes: "65-110mm",
    },
    images: [],
  },
  {
    id: "e2",
    name: "Oil Drain Pan",
    code: "EQ-502",
    type: "Equipment",
    notes: "Heavy-duty oil drain pan with spout",
    attributes: {
      Capacity: "15 liters",
      Material: "High-density polyethylene",
      Features: "Anti-splash rim, built-in handle",
    },
    images: [],
  },
  {
    id: "f4",
    name: "Fuel Filter Diesel",
    code: "FF-404",
    type: "Filter",
    notes: "Diesel fuel filter for trucks and heavy vehicles",
    attributes: {
      "Flow Rate": "150 L/h",
      "Micron Rating": "10 micron",
      Connections: "M14 x 1.5",
    },
    images: [],
  },
];

// Check if seed data is needed and load it
export async function loadSeedIfNeeded() {
  if (typeof window === "undefined") return; // SSR guard

  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing || existing === "") {
      // Use fake data initially
      localStorage.setItem(STORAGE_KEY, JSON.stringify(FAKE_SEED_DATA));
      console.log("✅ Loaded fake seed data into localStorage");
    }
  } catch (error) {
    console.error("Error loading seed data:", error);
    // Force reload seed data
    localStorage.setItem(STORAGE_KEY, JSON.stringify(FAKE_SEED_DATA));
  }
}

// Get all filters from localStorage
export function getAllFilters() {
  if (typeof window === "undefined") return []; // SSR guard

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data || data === "") {
      console.log("No data found, returning empty array");
      return [];
    }
    return JSON.parse(data);
  } catch (error) {
    console.error("Error parsing localStorage data:", error);
    // Clear corrupted data and reload seed
    localStorage.removeItem(STORAGE_KEY);
    loadSeedIfNeeded();
    return FAKE_SEED_DATA;
  }
}

// Add a new filter
export function addFilter(item) {
  if (typeof window === "undefined") return null; // SSR guard

  const filters = getAllFilters();
  const newItem = {
    ...item,
    id: Date.now().toString(), // Simple ID generation
  };
  filters.push(newItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  return newItem;
}

// Update an existing filter
export function updateFilter(id, updatedItem) {
  if (typeof window === "undefined") return null; // SSR guard

  const filters = getAllFilters();
  const index = filters.findIndex((f) => f.id === id);
  if (index !== -1) {
    filters[index] = { ...updatedItem, id }; // Preserve ID
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
    return filters[index];
  }
  return null;
}

// Delete a filter
export function deleteFilter(id) {
  if (typeof window === "undefined") return false; // SSR guard

  const filters = getAllFilters();
  const filtered = filters.filter((f) => f.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

// Get a single filter by ID
export function getFilterById(id) {
  if (typeof window === "undefined") return null; // SSR guard

  const filters = getAllFilters();
  return filters.find((f) => f.id === id) || null;
}
