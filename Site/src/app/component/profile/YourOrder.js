'use client';
import { CheckCircle, Clock, Truck, Package } from 'lucide-react';

export default function YourOrdersPage() {
  const orders = [
    {
      id: "aev234567",
      image: "https://images.unsplash.com/photo-1552062407-291826bfb7f0?w=200&h=200&fit=crop",
      name: "Serene",
      type: "Unisex",
      price: "₹120",
      currentStatus: "Shipped",
      tracking: [
        { status: "Order placed", date: "Mar 10, 2024" },
        { status: "Preparing", date: "Mar 11, 2024" },
        { status: "Shipped", date: "Mar 13, 2024" },
        { status: "Delivered", date: "" }
      ],
      deliveryAddress: "John Doe\n123 Street\nCity",
      shippingUpdate: "John@gmail.com"
    },
    {
      id: "aev234568",
      image: "https://images.unsplash.com/photo-1556821552-22121f39c6d9?w=200&h=200&fit=crop",
      name: "Ethereal",
      type: "Women",
      price: "₹150",
      currentStatus: "Preparing",
      tracking: [
        { status: "Order placed", date: "Apr 1, 2024" },
        { status: "Preparing", date: "Apr 2, 2024" },
        { status: "Shipped", date: "" },
        { status: "Delivered", date: "" }
      ],
      deliveryAddress: "Jane Doe\n789 Street\nCity",
      shippingUpdate: "Jane@gmail.com"
    }
  ];

  const statusSteps = ["Order placed", "Preparing", "Shipped", "Delivered"];

  const getStatusIndex = (status) => {
    const steps = { "Order placed": 0, "Preparing": 1, "Shipped": 2, "Delivered": 3 };
    return steps[status] || 0;
  };

  return (
    <div className="w-full min-h-screen bg-orange-50 py-8 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-purple-900 mb-8">Your Orders</h1>

        <div className="space-y-8">
          {orders.map((order, idx) => {
            const currentStatus = order.currentStatus;
            return (
              <div key={idx} className="border-4 border-purple-300 rounded-3xl p-6 bg-white">
                {/* Order ID */}
                <div className="mb-4">
                  <p className="text-xs text-gray-600 uppercase tracking-wide">Order Id</p>
                  <p className="text-lg font-bold text-gray-900">{order.id}</p>
                </div>

                {/* Order Details */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="flex gap-4 mb-6">
                      <img
                        src={order.image}
                        alt={order.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-xs text-gray-600 uppercase">{order.name}</p>
                        <p className="text-xs text-gray-600 uppercase">{order.type}</p>
                        <p className="text-2xl font-bold text-gray-900 mt-2">{order.price}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 uppercase tracking-wide mb-2">Delivery address</p>
                      <p className="text-xs text-gray-800 whitespace-pre-line leading-relaxed">
                        {order.deliveryAddress}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wide mb-3">Shipping Updates</p>
                    <p className="text-xs text-gray-800 whitespace-pre-line mb-6 leading-relaxed">
                      {order.shippingUpdate}
                    </p>
                    <p className="text-purple-600 font-semibold text-xs cursor-pointer uppercase">
                      Edit
                    </p>
                  </div>
                </div>

                {/* Status Timeline */}
                <div className="mb-6 pb-6 ">
                  <div className="relative flex items-start justify-between">
                    {order.tracking.map((step, stepIdx) => (
                      <div key={stepIdx} className="flex flex-col items-center flex-1 relative">
                        {/* Line segment after this dot (except for the last one) */}
                        {stepIdx < order.tracking.length - 1 && (
                          <div
                            className={`absolute left-1/2 top-1.5 h-1 w-full ${
                              stepIdx < getStatusIndex(currentStatus)
                                ? 'bg-purple-600'
                                : 'bg-purple-200'
                            }`}
                            style={{ transform: 'translateY(0)' }}
                          />
                        )}
                        
                        <div
                          className={`w-3 h-3 rounded-full mb-1 z-10 relative ${
                            stepIdx <= getStatusIndex(currentStatus)
                              ? 'bg-purple-600'
                              : 'bg-purple-200'
                          }`}
                        />
                        <p
                          className={`text-xs text-center font-medium ${
                            stepIdx <= getStatusIndex(currentStatus)
                              ? 'text-purple-600'
                              : 'text-purple-300'
                          }`}
                        >
                          {step.status}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {step.date || 'Pending'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 justify-center">
                  <button className="px-12 py-2 bg-purple-600 text-white font-bold rounded-full hover:bg-purple-700 transition-colors text-sm">
                    Track
                  </button>
                  <button className="px-12 py-2 border-2 border-purple-600 text-purple-600 font-bold rounded-full hover:bg-purple-50 transition-colors text-sm">
                    Cancel
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}