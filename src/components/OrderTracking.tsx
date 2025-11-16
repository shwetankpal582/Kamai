import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const orderStages = [
  { id: 1, label: 'Order Placed', icon: '✓', time: '2:30 PM' },
  { id: 2, label: 'Restaurant Accepted', icon: '✓', time: '2:32 PM' },
  { id: 3, label: 'Preparing Your Food', icon: '🍳', time: '2:35 PM' },
  { id: 4, label: 'Ready for Pickup', icon: '📦', time: 'Expected 2:50 PM' },
  { id: 5, label: 'Out for Delivery', icon: '🚗', time: 'Expected 2:55 PM' },
  { id: 6, label: 'Delivered', icon: '🎉', time: 'Expected 3:00 PM' },
];

export default function OrderTracking() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [currentStage, setCurrentStage] = useState(3);

  useEffect(() => {
    // Simulate order progress
    const interval = setInterval(() => {
      setCurrentStage((prev) => {
        if (prev < 6) return prev + 1;
        return prev;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="flex items-center px-4 py-4">
          <button
            onClick={() => navigate('/home')}
            className="p-2 hover:bg-gray-50 rounded-full"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[#1A1A1A] ml-4">Track Order</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-4">
        {/* Order Info */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[#1A1A1A] mb-1">Order #{orderId?.slice(-8)}</h3>
              <p className="text-sm text-[#4F4F4F]">Estimated delivery: 30-35 minutes</p>
            </div>
            <div className="w-12 h-12 bg-[#00A884]/10 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#00A884]" />
            </div>
          </div>

          <div className="bg-[#F9FAFB] rounded-xl p-4">
            <p className="text-xs text-[#4F4F4F] mb-1">Delivering to</p>
            <p className="text-sm text-[#1A1A1A]">123 Main Street, New York, NY 10001</p>
          </div>
        </div>

        {/* Order Timeline */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-[#1A1A1A] mb-6">Order Status</h3>

          <div className="relative">
            {/* Progress Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${((currentStage - 1) / (orderStages.length - 1)) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="w-full bg-[#00A884]"
              />
            </div>

            {/* Stages */}
            <div className="space-y-8 relative">
              {orderStages.map((stage, index) => {
                const isCompleted = index + 1 <= currentStage;
                const isCurrent = index + 1 === currentStage;

                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 relative"
                  >
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 transition-all ${
                      isCompleted
                        ? 'bg-[#00A884] text-white'
                        : isCurrent
                        ? 'bg-[#00A884]/20 text-[#00A884] ring-4 ring-[#00A884]/10'
                        : 'bg-gray-200 text-gray-400'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <Circle className="w-6 h-6" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <h4 className={`mb-1 ${isCompleted || isCurrent ? 'text-[#1A1A1A]' : 'text-[#4F4F4F]'}`}>
                        {stage.label}
                      </h4>
                      <p className="text-sm text-[#4F4F4F]">{stage.time}</p>
                      {isCurrent && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="mt-2 inline-block"
                        >
                          <span className="text-xs bg-[#00A884]/10 text-[#00A884] px-3 py-1 rounded-full">
                            In Progress
                          </span>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Delivery Person Info (when out for delivery) */}
        {currentStage >= 5 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 mt-6 shadow-sm"
          >
            <h3 className="text-[#1A1A1A] mb-4">Delivery Partner</h3>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#00A884]/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
              <div className="flex-1">
                <h4 className="text-[#1A1A1A] mb-1">John Driver</h4>
                <p className="text-sm text-[#4F4F4F]">Delivery Partner</p>
              </div>
              <button className="w-12 h-12 bg-[#00A884] rounded-full flex items-center justify-center text-white">
                📞
              </button>
            </div>
          </motion.div>
        )}

        {/* Help */}
        <div className="mt-6 text-center">
          <button className="text-sm text-[#00A884]">
            Need help with your order?
          </button>
        </div>
      </div>
    </div>
  );
}
