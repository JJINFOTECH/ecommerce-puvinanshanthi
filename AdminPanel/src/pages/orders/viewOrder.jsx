import { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getOrderById, updateOrderStatus } from "../../redux/action/orderAction";
import { clearUpdateStatus } from "../../redux/slice/orderSlice";
import toast from "react-hot-toast";

function OrderDetail() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  
  const isEditMode = searchParams.get("edit") === "true";
  const [editingStatus, setEditingStatus] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");

  const { selectedOrder, loading, error, updateLoading, updateSuccess } = useSelector(
    (state) => state.orders
  );

  const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];

  useEffect(() => {
    if (orderId) dispatch(getOrderById(orderId));
  }, [dispatch, orderId]);

  useEffect(() => {
    if (selectedOrder) {
      setSelectedStatus(selectedOrder.status || "pending");
      if (isEditMode) {
        setEditingStatus(true);
      }
    }
  }, [selectedOrder, isEditMode]);

  useEffect(() => {
    if (updateSuccess) {
      setEditingStatus(false);
      toast.success("Order status updated successfully!"); 
      dispatch(clearUpdateStatus());
      navigate(`/vieworder/${orderId}`, { replace: true });
    }
  }, [updateSuccess, dispatch, navigate, orderId]);

  const handleEditClick = () => {
    setEditingStatus(true);
  };

  const handleCancelEdit = () => {
    setEditingStatus(false);
    setSelectedStatus(selectedOrder.status || "pending");
    if (isEditMode) {
      navigate(`/vieworder/${orderId}`, { replace: true });
    }
  };

  const handleSaveStatus = () => {
    if (selectedStatus === selectedOrder.status) {
      toast("No changes made to the status", { icon: "⚠️" }); 
      return;
    }

    if (window.confirm(`Are you sure you want to change the order status to "${selectedStatus}"?`)) {
      dispatch(updateOrderStatus({ orderId, status: selectedStatus }));
    }
  };

  if (loading) return <div className="p-6">Loading order details...</div>;
  if (error)
    return <div className="p-6 text-red-600">{error.message || error}</div>;
  if (!selectedOrder) return <div className="p-6">Order not found</div>;

  const order = selectedOrder;
  const customer = order.user || {};
  const address = order.address || {};
  const items = order.orderItems || [];

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "processing":
        return "bg-blue-100 text-blue-700";
      case "shipped":
        return "bg-indigo-100 text-indigo-700";
      case "delivered":
        return "bg-green-100 text-green-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Page Header */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Order Details</h1>
          <p className="text-sm text-gray-500">
            Track and manage customer order details
          </p>
        </div>
        {!editingStatus && (
          <button
            onClick={handleEditClick}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Edit Status
          </button>
        )}
      </div>

      {/* Order Info Card */}
      <div className="bg-white rounded-lg shadow p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          {/* Left Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-2">
                Order Number
              </h3>
              <p className="text-base text-gray-900 font-medium">
                {order.orderNumber}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-2">Status</h3>
              {editingStatus ? (
                <div className="space-y-3">
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    disabled={updateLoading}
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveStatus}
                      disabled={updateLoading}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {updateLoading ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      disabled={updateLoading}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <span
                  className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status ? order.status.charAt(0).toUpperCase() + order.status.slice(1) : "Unknown"}
                </span>
              )}
            </div>

            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-2">
                Created At
              </h3>
              <p className="text-base text-gray-900">
                {new Date(order.createdAt).toLocaleString("en-IN")}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-2">
                Payment Status
              </h3>
              <p
                className={`text-sm font-medium ${
                  order.paymentStatus === "paid"
                    ? "text-green-600"
                    : "text-yellow-600"
                }`}
              >
                {order.paymentStatus || "N/A"}
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-2">
                Customer Details
              </h3>
              <p className="text-base text-gray-900 font-medium">
                {customer.firstName} {customer.lastName}
              </p>
              <p className="text-sm text-gray-500">{customer.emailId}</p>
              <p className="text-sm text-gray-500">{customer.mobileNumber}</p>
            </div>

            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-2">
                Shipping Address
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {address.fullName}, {address.address1}
                {address.address2 ? `, ${address.address2}` : ""},<br />
                {address.city}, {address.state}, {address.country} -{" "}
                {address.zipCode}
                <br />
                <span className="text-gray-500">Landmark:</span>{" "}
                {address.landmark || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Product Items */}
        <div className="mt-10 border-t pt-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Ordered Products
          </h2>
          {items.length > 0 ? (
            <div className="divide-y">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-4"
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={
                        item.productVariant?.imageUrl ||
                        item.productVariant?.product?.thumbnail ||
                        "https://via.placeholder.com/80"
                      }
                      alt={item.productVariant?.product?.name || "Product"}
                      className="w-20 h-20 rounded-lg object-cover border"
                    />
                    <div>
                      <p className="font-medium text-gray-900">
                        {item.productVariant?.product?.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {item.variantDetails}
                      </p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity || 0}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-900 font-medium">
                    ₹{(item.totalPrice || 0).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No products found</p>
          )}
        </div>

        {/* Order Summary */}
        <div className="mt-10 border-t pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-xs font-medium text-gray-500 mb-2">
              Notes / Instructions
            </h3>
            <p className="text-sm text-gray-700">
              {order.notes || "No additional notes"}
            </p>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{(order.subtotal || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax:</span>
              <span>₹{(order.taxAmount || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>₹{(order.shippingCharge || 0).toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Discount:</span>
                <span>- ₹{(order.discount || 0).toFixed(2)}</span>
              </div>
            )}
            <div className="border-t pt-2 flex justify-between font-semibold text-gray-900">
              <span>Total:</span>
              <span>₹{(order.totalAmount || 0).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="flex justify-start mt-8">
          <button
            onClick={() => navigate("/orders")}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            Back to Orders
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderDetail;