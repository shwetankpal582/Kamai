import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import TopNavbar from './TopNavbar';
import ResponsiveNav from './ResponsiveNav';

interface OrderHistoryProps {
  onLogout: () => void;
  cartCount?: number;
}

const mockOrders = [
  {
    id: '1731682451234',
    restaurantName: 'Bella Italia',
    items: [
      { name: 'Margherita Pizza', quantity: 2, price: 25.98 },
      { name: 'Garlic Bread', quantity: 1, price: 5.99 }
    ],
    totalPaid: 35.97,
    gst: 1.80,
    deliveryFee: 2.99,
    status: 'Delivered',
    date: 'Nov 15, 2025',
    time: '2:30 PM'
  },
  {
    id: '1731596051234',
    restaurantName: 'Burger House',
    items: [
      { name: 'Classic Beef Burger', quantity: 1, price: 9.99 },
      { name: 'Fries', quantity: 1, price: 3.99 }
    ],
    totalPaid: 16.97,
    gst: 0.85,
    deliveryFee: 2.99,
    status: 'Delivered',
    date: 'Nov 14, 2025',
    time: '7:45 PM'
  },
  {
    id: '1731509651234',
    restaurantName: 'Spice Garden',
    items: [
      { name: 'Chicken Tikka Masala', quantity: 1, price: 14.99 },
      { name: 'Naan Bread', quantity: 2, price: 5.98 }
    ],
    totalPaid: 24.96,
    gst: 1.25,
    deliveryFee: 2.99,
    status: 'Cancelled',
    date: 'Nov 13, 2025',
    time: '1:15 PM'
  }
];

export default function OrderHistory({ onLogout, cartCount = 0 }: OrderHistoryProps) {
  const navigate = useNavigate();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const toggleOrder = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 lg:pb-20">
      <TopNavbar showSearch={false} fullWidth={true} />

      <div className="max-w-[1400px] mx-auto p-4 lg:p-6">
        <h1 className="text-[#1A1A1A] mb-6">My Orders</h1>
        {mockOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-20 h-20 bg-[#F9FAFB] rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">📦</span>
            </div>
            <h3 className="text-[#1A1A1A] mb-2">No orders yet</h3>
            <p className="text-sm text-[#4F4F4F] text-center mb-6">
              Start ordering delicious food from your favorite restaurants
            </p>
            <Button
              onClick={() => navigate('/home')}
              className="h-12 px-8 bg-[#00A884] hover:bg-[#00A884]/90 text-white"
            >
              Browse Restaurants
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {mockOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {/* Order Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-[#1A1A1A] mb-1">{order.restaurantName}</h3>
                      <p className="text-sm text-[#4F4F4F]">
                        Order #{order.id.slice(-8)} • {order.date} at {order.time}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      order.status === 'Delivered'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#4F4F4F] mb-1">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''}
                      </p>
                      <p className="text-[#1A1A1A]">${order.totalPaid.toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => toggleOrder(order.id)}
                      className="flex items-center gap-2 text-sm text-[#00A884]"
                    >
                      {expandedOrder === order.id ? 'Hide Details' : 'View Details'}
                      {expandedOrder === order.id ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Order Details */}
                {expandedOrder === order.id && (
                  <div className="p-4 bg-[#F9FAFB]">
                    {/* Items */}
                    <div className="mb-4">
                      <h4 className="text-sm text-[#1A1A1A] mb-3">Items</h4>
                      <div className="space-y-2">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <span className="text-[#4F4F4F]">
                              {item.name} × {item.quantity}
                            </span>
                            <span className="text-[#1A1A1A]">${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bill Breakdown */}
                    <div className="pt-4 border-t border-gray-200">
                      <h4 className="text-sm text-[#1A1A1A] mb-3">Bill Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-[#4F4F4F]">
                          <span>Item Total</span>
                          <span>${(order.totalPaid - order.gst - order.deliveryFee).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-[#4F4F4F]">
                          <span>GST & Charges</span>
                          <span>${order.gst.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-[#4F4F4F]">
                          <span>Delivery Fee</span>
                          <span>${order.deliveryFee.toFixed(2)}</span>
                        </div>
                        <div className="pt-2 border-t border-gray-200 flex justify-between text-[#1A1A1A]">
                          <span>Total Paid</span>
                          <span>${order.totalPaid.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 pt-4 border-t border-gray-200 flex gap-3">
                      {order.status === 'Delivered' && (
                        <>
                          <Button
                            onClick={() => navigate(`/restaurant/${1}`)}
                            variant="outline"
                            className="flex-1 h-10 border-2 border-gray-200"
                          >
                            Reorder
                          </Button>
                          <Button
                            className="flex-1 h-10 bg-[#00A884] hover:bg-[#00A884]/90 text-white"
                          >
                            Rate Order
                          </Button>
                        </>
                      )}
                      {order.status === 'Cancelled' && (
                        <Button
                          onClick={() => navigate(`/restaurant/${1}`)}
                          className="flex-1 h-10 bg-[#00A884] hover:bg-[#00A884]/90 text-white"
                        >
                          Order Again
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <ResponsiveNav cartCount={cartCount} />
    </div>
  );
}