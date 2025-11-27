import { useState } from 'react';
import { ChevronDown, ChevronUp, X, SlidersHorizontal } from 'lucide-react';

export default function FilterSidebar({ 
  filters = {
    colors: [],
    sizes: [],
    categories: [],
    types: [],
    fabrics: [],
    priceRange: [50, 200],
    sortBy: "featured",
  },
  setFilters = () => {},
  products = []
}) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    colors: true,
    sizes: true,
    fabric: true,
    type: true,
  });

  // Extract unique values from products
  const allColors = [...new Set(products.flatMap(p => p.colors || []))];
  const allSizes = [...new Set(products.flatMap(p => p.sizes || []))];
  const allCategories = [...new Set(products.map(p => p.category).filter(Boolean))];
  const allTypes = [...new Set(products.map(p => p.type).filter(Boolean))];
  const allFabrics = [...new Set(products.map(p => p.fabric).filter(Boolean))];

  // Default options if products don't have data
  const defaultSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', '40'];
  const defaultCategories = ['T-Shirts', 'Shirts', 'Jeans', 'Trousers', 'Jackets', 'Hoodies', 'Sweaters', 'Shorts'];
  const defaultTypes = ['Casual', 'Formal', 'Sports', 'Ethnic', 'Party Wear', 'Streetwear'];
  const defaultFabrics = ['Cotton', 'Polyester', 'Denim', 'Linen', 'Silk', 'Wool', 'Rayon', 'Blend'];

  const categories = allCategories.length > 0 ? allCategories : defaultCategories;
  const types = allTypes.length > 0 ? allTypes : defaultTypes;
  const fabrics = allFabrics.length > 0 ? allFabrics : defaultFabrics;
  const sizes = allSizes.length > 0 ? allSizes : defaultSizes;

  const colorDisplay = {
    red: "#EF4444",
    blue: "#3B82F6",
    green: "#10B981",
    yellow: "#F59E0B",
    pink: "#EC4899",
    purple: "#A855F7",
    black: "#000000",
    white: "#FFFFFF",
    orange: "#F97316",
    cyan: "#06B6D4",
    brown: "#92400E",
    gray: "#6B7280",
    beige: "#D4C5B9",
    navy: "#1E3A8A",
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleColorToggle = (color) => {
    setFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const handleSizeToggle = (size) => {
    setFilters(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleCategoryToggle = (category) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories?.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...(prev.categories || []), category]
    }));
  };

  const handleTypeToggle = (type) => {
    setFilters(prev => ({
      ...prev,
      types: prev.types?.includes(type)
        ? prev.types.filter(t => t !== type)
        : [...(prev.types || []), type]
    }));
  };

  const handleFabricToggle = (fabric) => {
    setFilters(prev => ({
      ...prev,
      fabrics: prev.fabrics?.includes(fabric)
        ? prev.fabrics.filter(f => f !== fabric)
        : [...(prev.fabrics || []), fabric]
    }));
  };

  const clearFilters = () => {
    setFilters({
      colors: [],
      sizes: [],
      categories: [],
      types: [],
      fabrics: [],
      priceRange: [50, 200],
      sortBy: "featured",
    });
  };

  const activeFiltersCount = 
    (filters.colors?.length || 0) + 
    (filters.sizes?.length || 0) + 
    (filters.categories?.length || 0) +
    (filters.types?.length || 0) +
    (filters.fabrics?.length || 0);

  const FilterSection = ({ title, section, children }) => (
    <div className="mb-6 border-b border-gray-300 pb-5">
      <button
        onClick={() => toggleSection(section)}
        className="flex justify-between items-center w-full text-left hover:opacity-80 transition-opacity"
      >
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        {expandedSections[section] ? (
          <ChevronUp className="w-5 h-5 text-gray-700" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-700" />
        )}
      </button>
      {expandedSections[section] && (
        <div className="mt-4 animate-in fade-in duration-200">{children}</div>
      )}
    </div>
  );

  return (
    <div className="w-72 bg-white shadow-xl rounded-2xl m-6 p-7 h-screen border border-gray-200 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-7 pb-5 border-b border-gray-300">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="w-6 h-6 text-purple-600" />
          <h2 className="text-xl font-bold text-gray-900">Filters</h2>
          {activeFiltersCount > 0 && (
            <span className="bg-purple-600 text-white text-xs font-bold rounded-full px-2.5 py-1">
              {activeFiltersCount}
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <button 
            onClick={clearFilters}
            className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 text-sm font-semibold px-3 py-1 rounded-lg transition-all"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-2">
        {/* Category Filter */}
        <FilterSection title="Category" section="category">
          <div className="space-y-3">
            {categories.map((category) => (
              <label key={category} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.categories?.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                  className="w-5 h-5 text-purple-600 rounded border-gray-400 focus:ring-2 focus:ring-purple-500 cursor-pointer"
                />
                <span className="ml-3 text-base text-gray-800 group-hover:text-purple-600 transition-colors font-medium">
                  {category}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Price Filter */}
        <FilterSection title="Price Range" section="price">
          <div className="space-y-4">
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={filters.priceRange[1]}
              onChange={(e) =>
                setFilters(prev => ({
                  ...prev,
                  priceRange: [50, parseInt(e.target.value)],
                }))
              }
              className="w-full accent-purple-600 cursor-pointer h-2"
            />
            <div className="flex justify-between items-center gap-3">
              <div className="bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
                <span className="text-base font-bold text-purple-700">₹{filters.priceRange[0]}</span>
              </div>
              <span className="text-gray-400">—</span>
              <div className="bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
                <span className="text-base font-bold text-purple-700">₹{filters.priceRange[1]}</span>
              </div>
            </div>
          </div>
        </FilterSection>

        {/* Color Filter */}
        <FilterSection title="Colors" section="colors">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-4">
              {(allColors.length > 0 ? allColors : Object.keys(colorDisplay)).map((color) => {
                const bgColor = colorDisplay[color] || color;
                const isSelected = filters.colors.includes(color);
                return (
                  <button
                    key={color}
                    onClick={() => handleColorToggle(color)}
                    className={`relative w-12 h-12 rounded-full transition-all transform hover:scale-110 ${
                      isSelected
                        ? "ring-3 ring-purple-600 ring-offset-2 scale-110 shadow-lg"
                        : "ring-2 ring-gray-300 hover:ring-gray-400 shadow-md"
                    }`}
                    style={{ backgroundColor: bgColor }}
                    title={color}
                  >
                    {isSelected && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className={`w-4 h-4 rounded-full ${bgColor === '#FFFFFF' || bgColor === '#F59E0B' ? 'bg-gray-800' : 'bg-white'}`} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            {filters.colors.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {filters.colors.map(color => (
                  <span key={color} className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1.5 rounded-full border border-purple-300">
                    {color}
                    <X className="w-4 h-4 cursor-pointer hover:text-purple-900 transition-colors" onClick={() => handleColorToggle(color)} />
                  </span>
                ))}
              </div>
            )}
          </div>
        </FilterSection>

        {/* Size Filter */}
        <FilterSection title="Sizes" section="sizes">
          <div className="grid grid-cols-4 gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => handleSizeToggle(size)}
                className={`py-3 px-2 text-sm font-bold rounded-lg transition-all transform hover:scale-105 ${
                  filters.sizes.includes(size)
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-300"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300 border border-gray-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Type Filter */}
        <FilterSection title="Type" section="type">
          <div className="space-y-3">
            {types.map((type) => (
              <label key={type} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.types?.includes(type)}
                  onChange={() => handleTypeToggle(type)}
                  className="w-5 h-5 text-purple-600 rounded border-gray-400 focus:ring-2 focus:ring-purple-500 cursor-pointer"
                />
                <span className="ml-3 text-base text-gray-800 group-hover:text-purple-600 transition-colors font-medium">
                  {type}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Fabric Filter */}
        <FilterSection title="Fabric" section="fabric">
          <div className="space-y-3">
            {fabrics.map((fabric) => (
              <label key={fabric} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.fabrics?.includes(fabric)}
                  onChange={() => handleFabricToggle(fabric)}
                  className="w-5 h-5 text-purple-600 rounded border-gray-400 focus:ring-2 focus:ring-purple-500 cursor-pointer"
                />
                <span className="ml-3 text-base text-gray-800 group-hover:text-purple-600 transition-colors font-medium">
                  {fabric}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>

      {/* Footer Button */}
      <div className="mt-auto pt-6 border-t border-gray-300">
        <button className="w-full py-4 bg-purple-600 text-white rounded-xl font-bold text-lg hover:bg-purple-700 transition-all transform hover:scale-105 shadow-lg shadow-purple-300 active:scale-95">
          Apply Filters
        </button>
      </div>
    </div>
  );
}