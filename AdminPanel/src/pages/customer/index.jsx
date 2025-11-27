import { useState, useEffect } from "react";
import {
  Eye,
  Trash2,
  Download,
  ChevronLeft,
  ChevronRight,
  Filter,
  ArrowUpDown,
  Search,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCustomers, getCustomerById } from "../../redux/action/customerAction";

function CustomerList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { customerList, loading, error } = useSelector((state) => state.customers);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOrders, setFilterOrders] = useState("All");
  const [sortOption, setSortOption] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);

  useEffect(() => {
    dispatch(getCustomers());
  }, [dispatch]);

  const parseAmount = (str) => Number(str.replace(/[₹,]/g, "")) || 0;

 
  const customers = Array.isArray(customerList?.data) 
    ? customerList.data 
    : Array.isArray(customerList) 
    ? customerList 
    : [];

  
  const formattedCustomers = customers.map((item, index) => ({
    id: item.id,
    customerId: item.user?.id || item.userId || `CUST-${index + 1}`,
    name: `${item.user?.firstName || ""} ${item.user?.lastName || ""}`.trim() || "N/A",
    email: item.user?.emailId || "-",
    phone: item.user?.mobileNumber || "-",
    totalOrders: item.loyaltyPoints || 0,
    totalSpent: "₹0",
    avatar:
      item.profilePicture ||
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  }));

  
  const filteredCustomers = formattedCustomers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.customerId.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesOrders = true;
    if (filterOrders === "1-10")
      matchesOrders = customer.totalOrders >= 1 && customer.totalOrders <= 10;
    else if (filterOrders === "11-20")
      matchesOrders = customer.totalOrders >= 11 && customer.totalOrders <= 20;
    else if (filterOrders === "21+")
      matchesOrders = customer.totalOrders >= 21;

    return matchesSearch && matchesOrders;
  });

  
  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    switch (sortOption) {
      case "A-Z":
        return a.name.localeCompare(b.name);
      case "Z-A":
        return b.name.localeCompare(a.name);
      case "Orders (High-Low)":
        return b.totalOrders - a.totalOrders;
      case "Orders (Low-High)":
        return a.totalOrders - b.totalOrders;
      case "Spent (High-Low)":
        return parseAmount(b.totalSpent) - parseAmount(a.totalSpent);
      case "Spent (Low-High)":
        return parseAmount(a.totalSpent) - parseAmount(b.totalSpent);
      default:
        return 0;
    }
  });


  const totalPages = Math.ceil(sortedCustomers.length / itemsPerPage);
  const currentCustomers = sortedCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleViewCustomer = async (id) => {
    try {
      
      await dispatch(getCustomerById(id)).unwrap();
      
      navigate(`/viewcustomer/${id}`);
    } catch (error) {
      console.error("Failed to fetch customer details:", error);
     
    }
  };

  // const handleDelete = (id) => {
  //   console.log("Delete customer:", id);
  // };

  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Customer Management</h1>
        <p className="text-sm text-gray-500">View and manage your customers</p>
      </div>

      {/* Search + Filters */}
      <div className="mb-4 flex items-center justify-between gap-4 relative">
        {/* Search */}
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name, email, or phone"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchTerm && (
            <X
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
            />
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowFilter(!showFilter);
                setShowSort(false);
              }}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="w-4 h-4" />
              Filter
            </button>
            {showFilter && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg w-44 z-10">
                {["All", "1-10", "11-20", "21+"].map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      setFilterOrders(range);
                      setShowFilter(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                      filterOrders === range ? "bg-gray-100 font-medium" : ""
                    }`}
                  >
                    {range === "All"
                      ? "All Orders"
                      : range === "21+"
                      ? "21+ Orders"
                      : `${range} Orders`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowSort(!showSort);
                setShowFilter(false);
              }}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <ArrowUpDown className="w-4 h-4" />
              Sort By
            </button>
            {showSort && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg w-56 z-10">
                {[
                  "A-Z",
                  "Z-A",
                  "Orders (High-Low)",
                  "Orders (Low-High)",
                  "Spent (High-Low)",
                  "Spent (Low-High)",
                ].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSortOption(option);
                      setShowSort(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                      sortOption === option ? "bg-gray-100 font-medium" : ""
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        {loading ? (
          <div className="text-center py-6 text-gray-500">Loading customers...</div>
        ) : error ? (
          <div className="text-center py-6 text-red-500">
            Failed to load customers.
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Phone
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Total Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Total Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentCustomers.length > 0 ? (
                currentCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {customer.customerId}
                    </td>
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img
                        src={customer.avatar}
                        alt={customer.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      {customer.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {customer.email}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {customer.phone}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {customer.totalOrders}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {customer.totalSpent}
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => handleViewCustomer(customer.id)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {/* <button
                        onClick={() => handleDelete(customer.id)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button> */}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center text-gray-500 py-6 text-sm"
                  >
                    No matching customers found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default CustomerList;