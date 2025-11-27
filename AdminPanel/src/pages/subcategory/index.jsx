import React, { useEffect, useState, useMemo } from "react";
import {
  Search,
  X,
  Filter,
  ArrowUpDown,
  Eye,
  Edit2,
  Trash2,
  PlusCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getSubcategories, deleteSubcategory } from "../../redux/action/subcategoryAction";
import { getCategories } from "../../redux/action/categoryAction";

function SubcategoryList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { subcategories, loading, error } = useSelector((state) => state.subcategories);
  const { categories } = useSelector((state) => state.categories);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const itemsPerPage = 10;

  useEffect(() => {
    dispatch(getSubcategories());
    dispatch(getCategories());
  }, [dispatch]);


  const filteredSubcategories = useMemo(() => {
    return (subcategories || []).filter((sub) => {
      const matchesSearch =
        sub.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.category?.name?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        filterCategory === "All" || sub.category?.name === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [subcategories, searchTerm, filterCategory]);

  
  const sortedSubcategories = useMemo(() => {
    if (!sortOption) return filteredSubcategories;
    return [...filteredSubcategories].sort((a, b) => {
      switch (sortOption) {
        case "A-Z":
          return a.name.localeCompare(b.name);
        case "Z-A":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });
  }, [filteredSubcategories, sortOption]);

  
  const totalPages = Math.ceil(sortedSubcategories.length / itemsPerPage);
  const paginatedSubcategories = sortedSubcategories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleView = (id) => {
    navigate(`/viewsubcategory/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this subcategory?")) {
      dispatch(deleteSubcategory(id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-6 relative">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Subcategory Management</h1>
        <p className="text-sm text-gray-500">
          Manage your product subcategories
        </p>
      </div>

      {/* Search + Filters + Add Button */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-64 sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search subcategories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center flex-wrap gap-3">
          {/* Add Subcategory */}
          <button
            onClick={() => navigate("/addeditsubcategory")}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <PlusCircle className="w-5 h-5" /> Add Subcategory
          </button>

          {/* Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowFilter(!showFilter);
                setShowSort(false);
              }}
              className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="w-4 h-4" /> Filter
            </button>
            {showFilter && (
              <div className="absolute z-10 mt-2 bg-white shadow-lg border rounded-lg w-48 right-0">
                <div className="flex justify-between items-center px-3 py-2 border-b">
                  <span className="text-sm font-medium text-gray-700">
                    Filter by Category
                  </span>
                  <X
                    className="w-4 h-4 cursor-pointer text-gray-400"
                    onClick={() => setShowFilter(false)}
                  />
                </div>
                <ul className="py-1 max-h-60 overflow-y-auto">
                  <li
                    onClick={() => {
                      setFilterCategory("All");
                      setShowFilter(false);
                    }}
                    className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                      filterCategory === "All" ? "bg-purple-50 text-purple-600" : ""
                    }`}
                  >
                    All
                  </li>
                  {categories.map((cat) => (
                    <li
                      key={cat.id}
                      onClick={() => {
                        setFilterCategory(cat.name);
                        setShowFilter(false);
                      }}
                      className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                        filterCategory === cat.name ? "bg-purple-50 text-purple-600" : ""
                      }`}
                    >
                      {cat.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => {
                setShowSort(!showSort);
                setShowFilter(false);
              }}
              className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <ArrowUpDown className="w-4 h-4" /> Sort
            </button>
            {showSort && (
              <div className="absolute z-10 mt-2 bg-white shadow-lg border rounded-lg w-40 right-0">
                <ul className="py-1">
                  {["A-Z", "Z-A"].map((sort) => (
                    <li
                      key={sort}
                      onClick={() => {
                        setSortOption(sort);
                        setShowSort(false);
                      }}
                      className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                        sortOption === sort ? "bg-purple-50 text-purple-600" : ""
                      }`}
                    >
                      {sort}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    Loading subcategories...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-red-500">
                    {error.message || "Failed to load subcategories"}
                  </td>
                </tr>
              ) : paginatedSubcategories.length > 0 ? (
                paginatedSubcategories.map((subcategory) => (
                  <tr key={subcategory.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      {subcategory.imageUrl ? (
                        <img
                          src={subcategory.imageUrl}
                          alt={subcategory.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-gray-400 text-xs">No Image</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{subcategory.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {subcategory.category?.name || "—"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {subcategory.description || "—"}
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => handleView(subcategory.id)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => navigate(`/addeditsubcategory/${subcategory.id}`)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(subcategory.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    No subcategories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Showing {paginatedSubcategories.length} of {sortedSubcategories.length} subcategories
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === i + 1
                    ? "bg-purple-600 text-white"
                    : "border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubcategoryList;