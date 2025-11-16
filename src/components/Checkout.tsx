import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, CreditCard, Wallet, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface CheckoutProps {
  cartItems: any[];
  onClearCart: () => void;
}

export default function Checkout({ cartItems, onClearCart }: CheckoutProps) {
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => {
      let itemPrice = item.selectedVariant ? item.selectedVariant.price : item.price;
      item.selectedAddons.forEach((addon: any) => {
        itemPrice += addon.price;
      });
      return sum + (itemPrice * item.quantity);
    }, 0);
  };

  const calculateGST = () => {
    return cartItems.reduce((sum, item) => {
      let itemPrice = item.selectedVariant ? item.selectedVariant.price : item.price;
      item.selectedAddons.forEach((addon: any) => {
        itemPrice += addon.price;
      });
      return sum + ((itemPrice * item.gst / 100) * item.quantity);
    }, 0);
  };

  const deliveryFee = 2.99;
  const subtotal = calculateSubtotal();
  const gst = calculateGST();
  const total = subtotal + gst + deliveryFee;

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      const orderId = Date.now().toString();
      onClearCart();
      navigate(`/order-confirmation/${orderId}`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="flex items-center px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-50 rounded-full"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[#1A1A1A] ml-4">Checkout</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-4 pb-32">
        {/* Delivery Address */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#00A884]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#00A884]" />
              </div>
              <div>
                <h3 className="text-[#1A1A1A] mb-1">Delivery Address</h3>
                <p className="text-sm text-[#4F4F4F]">123 Main Street</p>
                <p className="text-sm text-[#4F4F4F]">New York, NY 10001</p>
              </div>
            </div>
            <button className="text-sm text-[#00A884]">Change</button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h3 className="text-[#1A1A1A] mb-3">Order Summary</h3>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.cartId} className="flex items-start justify-between">
                <div className="flex items-start gap-2 flex-1">
                  <div className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    item.isVeg ? 'border-green-600' : 'border-red-600'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${
                      item.isVeg ? 'bg-green-600' : 'bg-red-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#1A1A1A]">{item.name}</p>
                    {item.selectedVariant && (
                      <p className="text-xs text-[#4F4F4F]">{item.selectedVariant.name}</p>
                    )}
                    {item.selectedAddons.length > 0 && (
                      <p className="text-xs text-[#4F4F4F]">
                        {item.selectedAddons.map((a: any) => a.name).join(', ')}
                      </p>
                    )}
                    <p className="text-xs text-[#4F4F4F]">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="text-sm text-[#1A1A1A]">
                  ${((item.selectedVariant ? item.selectedVariant.price : item.price) + 
                    item.selectedAddons.reduce((sum: number, a: any) => sum + a.price, 0)) * item.quantity}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bill Details */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h3 className="text-[#1A1A1A] mb-3">Bill Details</h3>
          <div className="space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="text-[#4F4F4F]">Item Total</span>
              <span className="text-[#1A1A1A]">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#4F4F4F]">GST & Restaurant Charges</span>
              <span className="text-[#1A1A1A]">${gst.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#4F4F4F]">Delivery Fee</span>
              <span className="text-[#1A1A1A]">${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t border-gray-200 flex justify-between">
              <span className="text-[#1A1A1A]">To Pay</span>
              <span className="text-[#1A1A1A]">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-[#1A1A1A] mb-3">Payment Method</h3>
          <div className="space-y-2">
            <button
              onClick={() => setSelectedPayment('card')}
              className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                selectedPayment === 'card'
                  ? 'border-[#00A884] bg-[#00A884]/5'
                  : 'border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F9FAFB] rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-[#4F4F4F]" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-[#1A1A1A]">Credit / Debit Card</p>
                  <p className="text-xs text-[#4F4F4F]">Visa, Mastercard, Amex</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#4F4F4F]" />
            </button>

            <button
              onClick={() => setSelectedPayment('wallet')}
              className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                selectedPayment === 'wallet'
                  ? 'border-[#00A884] bg-[#00A884]/5'
                  : 'border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F9FAFB] rounded-full flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-[#4F4F4F]" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-[#1A1A1A]">Digital Wallet</p>
                  <p className="text-xs text-[#4F4F4F]">Apple Pay, Google Pay</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#4F4F4F]" />
            </button>

            <button
              onClick={() => setSelectedPayment('cash')}
              className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                selectedPayment === 'cash'
                  ? 'border-[#00A884] bg-[#00A884]/5'
                  : 'border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F9FAFB] rounded-full flex items-center justify-center">
                  <span className="text-xl">💵</span>
                </div>
                <div className="text-left">
                  <p className="text-sm text-[#1A1A1A]">Cash on Delivery</p>
                  <p className="text-xs text-[#4F4F4F]">Pay when you receive</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#4F4F4F]" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-2xl mx-auto">
          <Button
            onClick={handlePlaceOrder}
            disabled={isProcessing}
            className="w-full h-12 bg-[#00A884] hover:bg-[#00A884]/90 text-white disabled:bg-gray-300"
          >
            {isProcessing ? 'Processing...' : `Place Order • $${total.toFixed(2)}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
