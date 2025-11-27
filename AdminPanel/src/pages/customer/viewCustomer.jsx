import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Download, ArrowLeft } from "lucide-react";
import { getCustomerById } from "../../redux/action/customerAction";

function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { selectedCustomer, loading, error } = useSelector((state) => state.customers);

  useEffect(() => {
    if (id) {
      dispatch(getCustomerById(id));
    }
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="text-center py-6 text-gray-500">Loading customer details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="text-center py-6 text-red-500">Failed to load customer details.</div>
      </div>
    );
  }

  if (!selectedCustomer) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="text-center py-6 text-gray-500">Customer not found</div>
      </div>
    );
  }

 
  const customer = {
    id: selectedCustomer.id,
    name: `${selectedCustomer.user?.firstName || ""} ${selectedCustomer.user?.lastName || ""}`.trim() || "N/A",
    customerId: selectedCustomer.user?.id || selectedCustomer.userId || "N/A",
    email: selectedCustomer.user?.emailId || "N/A",
    phone: selectedCustomer.user?.mobileNumber || "N/A",
    avatar: selectedCustomer.profilePicture || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    orders: [],
  };

 
  if (selectedCustomer.orders && Array.isArray(selectedCustomer.orders)) {
    customer.orders = selectedCustomer.orders.flatMap((order) => {
      
      return order.orderItems.map((item) => ({
        orderId: `#ORD-${order.id.substring(0, 8).toUpperCase()}`,
        product: `${item.productVariant?.product?.name || "N/A"} - ${item.productVariant?.color?.name || ""} (${item.productVariant?.size?.name || ""})`,
        price: `₹${item.price.toFixed(2)}`,
        quantity: item.quantity,
        totalPrice: `₹${(item.price * item.quantity).toFixed(2)}`,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=150&h=150&fit=crop",
        status: order.status,
        orderDate: new Date(order.createdAt).toLocaleDateString(),
      }));
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Customer Management</h1>
        <p className="text-sm text-gray-500">View And Manage Your Customers</p>
      </div>

      <div className="bg-white rounded-lg shadow p-8">
        {/* Header */}
        <div className="flex items-center gap-4 border-b pb-4 mb-6">
          <img src={customer.avatar} alt={customer.name} className="w-16 h-16 rounded-full object-cover" />
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{customer.name}</h2>
            <p className="text-sm text-gray-600">{customer.customerId}</p>
            <p className="text-sm text-gray-600">{customer.email}</p>
            <p className="text-sm text-gray-600">{customer.phone}</p>
          </div>
        </div>

        {/* Orders Table */}
        <table className="w-full border">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
            </tr>
          </thead>
          <tbody>
            {customer.orders.length > 0 ? (
              customer.orders.map((order, index) => (
                <tr key={index} className="hover:bg-gray-50 border-b">
                  <td className="px-6 py-4">{order.orderId}</td>
                  <td className="px-6 py-4">{order.product}</td>
                  <td className="px-6 py-4">{order.totalPrice}</td>
                  <td className="px-6 py-4">
                    <img src={order.image} alt={order.product} className="w-12 h-12 rounded object-cover" />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-gray-500 py-6 text-sm">
                  No orders found for this customer
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-end mt-6">
          <button className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
            <Download className="w-4 h-4" />
            Save Report
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomerDetail;