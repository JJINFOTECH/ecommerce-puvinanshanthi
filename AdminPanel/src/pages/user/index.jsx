import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Edit2,
  Trash2,
  Filter,
  ArrowUpDown,
  Download,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  X,
} from "lucide-react";
import { deleteUser, getUsers } from "../../redux/action/userAction";

export default function UsersList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userList, loading, error } = useSelector((state) => state.users);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortOption, setSortOption] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await dispatch(deleteUser(id));
      dispatch(getUsers());
    }
  };

  
  const filteredUsers = Array.isArray(userList)
    ? userList.filter((user) => {
        const fullName = `${user.firstName || ""} ${user.lastName || ""}`.toLowerCase();
        const matchesSearch =
          fullName.includes(searchTerm.toLowerCase()) ||
          user.emailId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.mobileNumber?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter =
          filterStatus === "All" ||
          user.role?.name?.toLowerCase() === filterStatus.toLowerCase();

        return matchesSearch && matchesFilter;
      })
    : [];

 
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortOption === "A-Z") return a.firstName.localeCompare(b.firstName);
    if (sortOption === "Z-A") return b.firstName.localeCompare(a.firstName);
    return 0;
  });


  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);
  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">User Management</h1>
        <p className="text-sm text-gray-500">Manage your registered users</p>
      </div>

      {/* Search + Filters + Add Button */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-64 sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center flex-wrap gap-3">
           {/* Add User */}
          <button
            onClick={() => navigate("/addedituser")}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <PlusCircle className="w-5 h-5" /> Add User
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
              <div className="absolute z-10 mt-2 bg-white shadow-lg border rounded-lg w-40">
                <div className="flex justify-between items-center px-3 py-2 border-b">
                  <span className="text-sm font-medium text-gray-700">
                    Filter by Role
                  </span>
                  <X
                    className="w-4 h-4 cursor-pointer text-gray-400"
                    onClick={() => setShowFilter(false)}
                  />
                </div>
                <ul className="py-1">
                  {["All", "Admin", "User", "Driver", "Manager"].map((status) => (
                    <li
                      key={status}
                      onClick={() => {
                        setFilterStatus(status);
                        setShowFilter(false);
                      }}
                      className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                        filterStatus === status ? "bg-purple-50 text-purple-600" : ""
                      }`}
                    >
                      {status}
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
              <div className="absolute z-10 mt-2 bg-white shadow-lg border rounded-lg w-36">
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mobile
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    Loading users...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-red-500">
                    {error.message || "Failed to load users"}
                  </td>
                </tr>
              ) : paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {user.firstName} {user.lastName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{user.emailId}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{user.mobileNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {user.role?.name || "-"}
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => navigate(`/addedituser?id=${user.id}`)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Showing {paginatedUsers.length} of {sortedUsers.length} users
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className="p-2 border border-gray-300 rounded hover:bg-gray-50"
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
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
              className="p-2 border border-gray-300 rounded hover:bg-gray-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
