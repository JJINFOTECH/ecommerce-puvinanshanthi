import { useState, useEffect } from "react";
import { Search, Filter, ArrowUpDown, PlusCircle, Edit2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getStocks } from "../../redux/action/stockAction";

export default function InventoryManagement() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortOption, setSortOption] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { stockList, loading, error } = useSelector((state) => state.stocks);

  const itemsPerPage = 10;

  useEffect(() => {
    dispatch(getStocks());
  }, [dispatch]);

  const getStatus = (item) => {
    if (item.availableQuantity === 0) return "Out Of Stock";
    if (item.availableQuantity < 5) return "Minimum Stock";
    if (item.availableQuantity < 10) return "Low Stock";
    return "In Stock";
  };

  const filtered = stockList.filter((item) => {
    const product = item.product || {};
    const category = product.subcategory?.category || {};
    const matchesSearch =
      product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || getStatus(item) === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (!sortOption) return 0;
    const nameA = a.product?.name || "";
    const nameB = b.product?.name || "";
    if (sortOption === "A-Z") return nameA.localeCompare(nameB);
    if (sortOption === "Z-A") return nameB.localeCompare(nameA);
    if (sortOption === "Available ↑") return a.availableQuantity - b.availableQuantity;
    if (sortOption === "Available ↓") return b.availableQuantity - a.availableQuantity;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / itemsPerPage);
  const paginated = sorted.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleEdit = (stockId) => {
    navigate(`/addeditinventory?id=${stockId}`);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-800">Inventory Management</h1>
        <p className="text-gray-500 text-sm">Monitor and manage stock levels</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {[
          { title: "Total Stock", value: stockList.length },
          { title: "Low Stock Items", value: stockList.filter((i) => getStatus(i) === "Low Stock").length },
          { title: "Out of Stock", value: stockList.filter((i) => getStatus(i) === "Out Of Stock").length },
          { title: "Reserved Stock", value: stockList.reduce((sum, i) => sum + (i.reservedQuantity || 0), 0) },
        ].map((item, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm text-gray-500 mb-1">{item.title}</h3>
                <p className="text-2xl font-bold">{item.value}</p>
              </div>
              <div className="bg-violet-100 text-violet-600 px-2 py-1 rounded-lg text-sm font-medium">📦</div>
            </div>
          </div>
        ))}
      </div>

      {/* Search + Filter + Sort */}
      <div className="flex items-center justify-between mb-4 relative">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search product, SKU, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-violet-500"
          />
        </div>

        <div className="flex items-center gap-3 relative">
          <button
            onClick={() => navigate("/addeditinventory")}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <PlusCircle className="w-5 h-5" /> Add Stock
          </button>

          {/* Filter */}
          <button
            onClick={() => {
              setShowFilter(!showFilter);
              setShowSort(false);
            }}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-100 relative"
          >
            <Filter className="w-4 h-4" /> Filter
          </button>

          {showFilter && (
            <div className="absolute top-12 right-32 bg-white border border-gray-200 rounded-lg shadow-lg w-48 z-10">
              {["All", "In Stock", "Low Stock", "Minimum Stock", "Out Of Stock"].map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    setFilterStatus(status);
                    setShowFilter(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    filterStatus === status ? "bg-violet-50 text-violet-700" : ""
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          )}

          {/* Sort */}
          <button
            onClick={() => {
              setShowSort(!showSort);
              setShowFilter(false);
            }}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-100"
          >
            <ArrowUpDown className="w-4 h-4" /> Sort By
          </button>

          {showSort && (
            <div className="absolute top-12 right-0 bg-white border border-gray-200 rounded-lg shadow-lg w-48 z-10">
              {["A-Z", "Z-A", "Available ↑", "Available ↓"].map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setSortOption(option);
                    setShowSort(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    sortOption === option ? "bg-violet-50 text-violet-700" : ""
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm min-w-max">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Product Name</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">SKU</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Category</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Total Stock</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Reserved</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Available</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : paginated.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-500">
                  No products found.
                </td>
              </tr>
            ) : (
              paginated.map((item, idx) => (
                <tr key={idx} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-6 py-4">{item.product?.name || "N/A"}</td>
                  <td className="px-6 py-4">{item.product?.sku || "N/A"}</td>
                  <td className="px-6 py-4">{item.product?.subcategory?.category?.name || "N/A"}</td>
                  <td className="px-6 py-4">{item.quantity}</td>
                  <td className="px-6 py-4">{item.reservedQuantity}</td>
                  <td className="px-6 py-4">{item.availableQuantity}</td>
                  
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        getStatus(item) === "In Stock"
                          ? "bg-green-100 text-green-700"
                          : getStatus(item) === "Low Stock"
                          ? "bg-yellow-100 text-yellow-700"
                          : getStatus(item) === "Minimum Stock"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {getStatus(item)}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleEdit(item.id)}
                      className="flex items-center gap-1 px-3 py-1 text-violet-600 hover:bg-violet-50 rounded-lg transition-colors"
                      title="Edit Stock"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span className="text-sm">Edit</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between items-center px-6 py-4 border-t text-sm text-gray-500">
          <div>
            Showing {(currentPage - 1) * itemsPerPage + 1}–
            {Math.min(currentPage * itemsPerPage, sorted.length)} of {sorted.length}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50"
            >
              &lt;
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border border-gray-300 rounded ${
                  currentPage === i + 1 ? "bg-violet-600 text-white" : "hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>

      {/* Footer Alert */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-6 flex items-start justify-between">
        <div>
          <p className="text-amber-700 font-medium">Low Stock Alert ⚠️</p>
          <p className="text-amber-600 text-sm mt-1">
            {filtered.filter((i) => getStatus(i) === "Low Stock" || getStatus(i) === "Minimum Stock").length} items are running low on stock.
          </p>
        </div>
        <button className="px-4 py-2 bg-violet-600 text-white text-sm rounded-lg hover:bg-violet-700">
          Save Report
        </button>
      </div>

      {error && (
        <div className="mt-4 text-red-500 font-medium">
          {error.message || "Something went wrong"}
        </div>
      )}
    </div>
  );
}