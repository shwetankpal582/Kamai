import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: any[];
  onUpdateQuantity: (cartId: number, quantity: number) => void;
}

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity }: CartDrawerProps) {
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const calculateItemTotal = (item: any) => {
    let total = item.selectedVariant ? item.selectedVariant.price : item.price;
    item.selectedAddons.forEach((addon: any) => {
      total += addon.price;
    });
    const gstAmount = (total * item.gst) / 100;
    return (total + gstAmount) * item.quantity;
  };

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
  const total = calculateSubtotal() + calculateGST() + deliveryFee;

  const groupedItems = cartItems.reduce((acc, item) => {
    if (!acc[item.restaurantId]) {
      acc[item.restaurantId] = {
        restaurantName: item.restaurantName,
        items: []
      };
    }
    acc[item.restaurantId].items.push(item);
    return acc;
  }, {} as any);

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end lg:items-center lg:justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative bg-white rounded-t-3xl lg:rounded-l-3xl lg:rounded-r-none w-full lg:max-w-md h-[90vh] lg:h-full overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#00A884]" />
                <h2 className="text-[#1A1A1A]">Your Cart</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-50 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8">
                <div className="w-20 h-20 bg-[#F9FAFB] rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-10 h-10 text-[#4F4F4F]" />
                </div>
                <h3 className="text-[#1A1A1A] mb-2">Your cart is empty</h3>
                <p className="text-sm text-[#4F4F4F] text-center">
                  Add items from a restaurant to start your order
                </p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4">
                  {Object.entries(groupedItems).map(([restaurantId, data]: [string, any]) => (
                    <div key={restaurantId} className="mb-6">
                      <h3 className="text-[#1A1A1A] mb-3">{data.restaurantName}</h3>
                      <div className="space-y-3">
                        {data.items.map((item: any) => (
                          <div key={item.cartId} className="bg-[#F9FAFB] rounded-xl p-3">
                            <div className="flex items-start gap-3">
                              <div className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 mt-1 ${
                                item.isVeg ? 'border-green-600' : 'border-red-600'
                              }`}>
                                <div className={`w-2 h-2 rounded-full ${
                                  item.isVeg ? 'bg-green-600' : 'bg-red-600'
                                }`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm text-[#1A1A1A] mb-1">{item.name}</h4>
                                {item.selectedVariant && (
                                  <p className="text-xs text-[#4F4F4F]">{item.selectedVariant.name}</p>
                                )}
                                {item.selectedAddons.length > 0 && (
                                  <p className="text-xs text-[#4F4F4F]">
                                    Add-ons: {item.selectedAddons.map((a: any) => a.name).join(', ')}
                                  </p>
                                )}
                                <p className="text-sm text-[#1A1A1A] mt-2">
                                  ${calculateItemTotal(item).toFixed(2)}
                                </p>
                              </div>
                              <div className="flex items-center gap-2 bg-white rounded-lg p-1">
                                <button
                                  onClick={() => onUpdateQuantity(item.cartId, item.quantity - 1)}
                                  className="w-7 h-7 flex items-center justify-center hover:bg-gray-50 rounded"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                <span className="text-sm w-6 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
                                  className="w-7 h-7 flex items-center justify-center hover:bg-gray-50 rounded"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Bill Details */}
                  <div className="bg-[#F9FAFB] rounded-xl p-4">
                    <h3 className="text-[#1A1A1A] mb-3 text-sm">Bill Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-[#4F4F4F]">
                        <span>Item Total</span>
                        <span>${calculateSubtotal().toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-[#4F4F4F]">
                        <span>GST</span>
                        <span>${calculateGST().toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-[#4F4F4F]">
                        <span>Delivery Fee</span>
                        <span>${deliveryFee.toFixed(2)}</span>
                      </div>
                      <div className="pt-2 border-t border-gray-200 flex justify-between text-[#1A1A1A]">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
                  <Button
                    onClick={handleCheckout}
                    className="w-full h-12 bg-[#00A884] hover:bg-[#00A884]/90 text-white"
                  >
                    Proceed to Checkout • ${total.toFixed(2)}
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
