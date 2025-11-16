import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <div className="bg-white rounded-3xl p-8 shadow-sm text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 bg-[#00A884]/10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 className="w-12 h-12 text-[#00A884]" />
          </motion.div>

          <h1 className="text-[#1A1A1A] mb-2">Order Placed Successfully!</h1>
          <p className="text-[#4F4F4F] mb-6">
            Your order has been confirmed and will be delivered soon
          </p>

          <div className="bg-[#F9FAFB] rounded-2xl p-6 mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-[#4F4F4F]">Order ID</span>
              <span className="text-sm text-[#1A1A1A]">#{orderId?.slice(-8)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-[#4F4F4F]">Estimated Delivery</span>
              <span className="text-sm text-[#1A1A1A]">30-35 minutes</span>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => navigate(`/order-tracking/${orderId}`)}
              className="w-full h-12 bg-[#00A884] hover:bg-[#00A884]/90 text-white"
            >
              Track Order
            </Button>
            <Button
              onClick={() => navigate('/home')}
              variant="outline"
              className="w-full h-12 border-2 border-gray-200"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
