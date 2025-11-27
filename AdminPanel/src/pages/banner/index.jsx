import { useEffect, useState, useMemo } from "react";
import {
  Search,
  PlusCircle,
  Eye,
  Edit2,
  Trash2,
  Download,
  ChevronLeft,
  ChevronRight,
  Filter,
  ArrowUpDown,
  Check,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getBanners, getBannerById, deleteBanner } from "../../redux/action/bannerAction";
import { clearSelectedBanner } from "../../redux/slice/bannerSlice";

function BannerListPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { bannerList, loading } = useSelector((state) => state.banners);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    dispatch(
      getBanners({
        page: currentPage,
        limit: itemsPerPage,
        sortBy: "createdAt",
        sortOrder: "desc",
      })
    );
  }, [dispatch, currentPage, itemsPerPage]);


  const banners = Array.isArray(bannerList?.data) ? bannerList.data : [];

  const filteredAndSortedBanners = useMemo(() => {
    let result = [...banners];

    if (searchQuery.trim() !== "") {
      result = result.filter((b) =>
        b.title?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterStatus !== "All") {
      result = result.filter(
        (b) => b.status?.toLowerCase() === filterStatus.toLowerCase()
      );
    }

    if (sortField) {
      result.sort((a, b) => {
        const valA = new Date(a[sortField]);
        const valB = new Date(b[sortField]);
        return sortOrder === "asc" ? valA - valB : valB - valA;
      });
    }

    return result;
  }, [banners, searchQuery, filterStatus, sortField, sortOrder]);

  const totalPages = Math.ceil(filteredAndSortedBanners.length / itemsPerPage);
  const paginatedBanners = filteredAndSortedBanners.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
    setSortOpen(false);
  };

  const handleViewBanner = async (id) => {
    await dispatch(getBannerById(id));
    navigate(`/viewbanner/${id}`);
  };


  const handleEditBanner = async (id) => {
    await dispatch(getBannerById(id));
    navigate(`/addeditbanner?id=${id}`);
  };


  const handleDeleteBanner = async (id) => {
    if (window.confirm("Are you sure you want to delete this banner?")) {
      const result = await dispatch(deleteBanner(id));
      if (result.meta.requestStatus === "fulfilled") {

        dispatch(
          getBanners({
            page: currentPage,
            limit: itemsPerPage,
            sortBy: "createdAt",
            sortOrder: "desc",
          })
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Banners</h1>
        <p className="text-sm text-gray-500">Manage promotional banners</p>
      </div>

      {/* Search + Filter + Sort */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 relative">
        {/* Search */}
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search banners..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              dispatch(clearSelectedBanner());
              navigate("/addeditbanner");
            }}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
          >
            <PlusCircle className="w-4 h-4" /> Add Banner
          </button>

          {/* Filter Button */}
          <div className="relative">
            <button
              onClick={() => {
                setFilterOpen(!filterOpen);
                setSortOpen(false);
              }}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
            >
              <Filter className="w-4 h-4" /> Filter
            </button>

            {filterOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {["All", "Active", "Inactive"].map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setFilterStatus(status);
                      setFilterOpen(false);
                    }}
                    className={`flex items-center justify-between w-full px-4 py-2 text-sm hover:bg-gray-50 ${filterStatus === status
                        ? "text-purple-600 font-medium"
                        : "text-gray-700"
                      }`}
                  >
                    {status}
                    {filterStatus === status && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Button */}
          <div className="relative">
            <button
              onClick={() => {
                setSortOpen(!sortOpen);
                setFilterOpen(false);
              }}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
            >
              <ArrowUpDown className="w-4 h-4" /> Sort By
            </button>

            {sortOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => handleSort("startDate")}
                  className={`flex items-center justify-between w-full px-4 py-2 text-sm hover:bg-gray-50 ${sortField === "startDate"
                      ? "text-purple-600 font-medium"
                      : "text-gray-700"
                    }`}
                >
                  Start Date
                  {sortField === "startDate" && <Check className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => handleSort("endDate")}
                  className={`flex items-center justify-between w-full px-4 py-2 text-sm hover:bg-gray-50 ${sortField === "endDate"
                      ? "text-purple-600 font-medium"
                      : "text-gray-700"
                    }`}
                >
                  End Date
                  {sortField === "endDate" && <Check className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading banners...</div>
        ) : paginatedBanners.length === 0 ? (
          <div className="text-center py-10 text-gray-500">No banners found.</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Banner Image
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Title
                </th>
                <th
                  onClick={() => handleSort("startDate")}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer"
                >
                  Start Date
                </th>
                <th
                  onClick={() => handleSort("endDate")}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer"
                >
                  End Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedBanners.map((banner) => (
                <tr key={banner.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <img
                      src={banner.imageUrl || banner.image}
                      alt={banner.title}
                      className="w-20 h-16 rounded object-cover"
                    />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{banner.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {banner.startDate ? new Date(banner.startDate).toLocaleDateString() : ""}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {banner.endDate ? new Date(banner.endDate).toLocaleDateString() : ""}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${banner.status?.toLowerCase() === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                        }`}
                    >
                      {banner.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex items-center gap-2">
                    <button
                      onClick={() => handleViewBanner(banner.id)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                      title="View"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleEditBanner(banner.id)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteBanner(banner.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              className="px-2 py-1 border border-gray-300 rounded text-sm"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>

          <div className="text-sm text-gray-600">
            Showing {paginatedBanners.length} of {filteredAndSortedBanners.length} records
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded text-sm ${currentPage === i + 1
                    ? "bg-purple-600 text-white"
                    : "border hover:bg-gray-50"
                  }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">
            <Download className="w-4 h-4" /> Save Report
          </button>
        </div>
      </div>
    </div>
  );
}

export default BannerListPage;