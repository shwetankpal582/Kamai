import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

interface AddOnModalProps {
  dish: any;
  restaurantId: number;
  restaurantName: string;
  onClose: () => void;
  onAddToCart: (item: any) => void;
}

export default function AddOnModal({ dish, restaurantId, restaurantName, onClose, onAddToCart }: AddOnModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<any>(
    dish.variants.length > 0 ? dish.variants[0] : null
  );
  const [selectedAddons, setSelectedAddons] = useState<any[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const toggleAddon = (addon: any) => {
    if (selectedAddons.find(a => a.name === addon.name)) {
      setSelectedAddons(selectedAddons.filter(a => a.name !== addon.name));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const calculateTotal = () => {
    let total = selectedVariant ? selectedVariant.price : dish.price;
    selectedAddons.forEach(addon => {
      total += addon.price;
    });
    const gstAmount = (total * dish.gst) / 100;
    return (total + gstAmount) * quantity;
  };

  const handleAddToCart = () => {
    onAddToCart({
      ...dish,
      restaurantId,
      restaurantName,
      quantity,
      selectedVariant,
      selectedAddons
    });
  };

  const requiredAddons = dish.addons.filter((a: any) => a.type === 'required');
  const optionalAddons = dish.addons.filter((a: any) => a.type === 'optional');
  const hasRequiredAddons = requiredAddons.some((addon: any) => 
    !selectedAddons.find(a => a.name === addon.name)
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end lg:items-center lg:justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50"
        />

        {/* Modal */}
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-white rounded-t-3xl lg:rounded-3xl w-full lg:max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex items-center justify-between z-10">
            <h2 className="text-[#1A1A1A]">{dish.name}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Variants */}
            {dish.variants.length > 0 && (
              <div className="mb-6">
                <h3 className="text-[#1A1A1A] mb-3">Choose Size</h3>
                <div className="space-y-2">
                  {dish.variants.map((variant: any) => (
                    <button
                      key={variant.name}
                      onClick={() => setSelectedVariant(variant)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        selectedVariant?.name === variant.name
                          ? 'border-[#00A884] bg-[#00A884]/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedVariant?.name === variant.name
                            ? 'border-[#00A884]'
                            : 'border-gray-300'
                        }`}>
                          {selectedVariant?.name === variant.name && (
                            <div className="w-3 h-3 rounded-full bg-[#00A884]" />
                          )}
                        </div>
                        <span className="text-[#1A1A1A]">{variant.name}</span>
                      </div>
                      <span className="text-[#1A1A1A]">${variant.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Required Add-ons */}
            {requiredAddons.length > 0 && (
              <div className="mb-6">
                <h3 className="text-[#1A1A1A] mb-1">Choose one (Required)</h3>
                <p className="text-xs text-[#4F4F4F] mb-3">Select at least one option</p>
                <div className="space-y-2">
                  {requiredAddons.map((addon: any) => (
                    <button
                      key={addon.name}
                      onClick={() => {
                        // For required addons, only one can be selected at a time
                        const otherRequired = selectedAddons.filter(
                          a => !requiredAddons.find((r: any) => r.name === a.name)
                        );
                        setSelectedAddons([...otherRequired, addon]);
                      }}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        selectedAddons.find(a => a.name === addon.name)
                          ? 'border-[#00A884] bg-[#00A884]/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedAddons.find(a => a.name === addon.name)
                            ? 'border-[#00A884]'
                            : 'border-gray-300'
                        }`}>
                          {selectedAddons.find(a => a.name === addon.name) && (
                            <div className="w-3 h-3 rounded-full bg-[#00A884]" />
                          )}
                        </div>
                        <span className="text-[#1A1A1A]">{addon.name}</span>
                      </div>
                      <span className="text-[#1A1A1A]">+${addon.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Add-ons */}
            {optionalAddons.length > 0 && (
              <div className="mb-6">
                <h3 className="text-[#1A1A1A] mb-1">Add-ons (Optional)</h3>
                <p className="text-xs text-[#4F4F4F] mb-3">Customize your order</p>
                <div className="space-y-2">
                  {optionalAddons.map((addon: any) => (
                    <button
                      key={addon.name}
                      onClick={() => toggleAddon(addon)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        selectedAddons.find(a => a.name === addon.name)
                          ? 'border-[#00A884] bg-[#00A884]/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                          selectedAddons.find(a => a.name === addon.name)
                            ? 'border-[#00A884] bg-[#00A884]'
                            : 'border-gray-300'
                        }`}>
                          {selectedAddons.find(a => a.name === addon.name) && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className="text-[#1A1A1A]">{addon.name}</span>
                      </div>
                      <span className="text-[#1A1A1A]">+${addon.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="text-[#1A1A1A] mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full bg-[#F9FAFB] hover:bg-gray-200 flex items-center justify-center"
                >
                  <span className="text-xl">−</span>
                </button>
                <span className="text-xl text-[#1A1A1A] w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full bg-[#F9FAFB] hover:bg-gray-200 flex items-center justify-center"
                >
                  <span className="text-xl">+</span>
                </button>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="bg-[#F9FAFB] rounded-xl p-4">
              <h3 className="text-[#1A1A1A] mb-3 text-sm">Price Breakdown</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#4F4F4F]">
                  <span>Item Price</span>
                  <span>${((selectedVariant ? selectedVariant.price : dish.price) * quantity).toFixed(2)}</span>
                </div>
                {selectedAddons.map((addon, index) => (
                  <div key={index} className="flex justify-between text-[#4F4F4F]">
                    <span>{addon.name}</span>
                    <span>+${(addon.price * quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-[#4F4F4F]">
                  <span>GST ({dish.gst}%)</span>
                  <span>${(((selectedVariant ? selectedVariant.price : dish.price) + selectedAddons.reduce((sum, a) => sum + a.price, 0)) * dish.gst / 100 * quantity).toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-gray-200 flex justify-between text-[#1A1A1A]">
                  <span>Total</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
            <Button
              onClick={handleAddToCart}
              disabled={hasRequiredAddons}
              className="w-full h-12 bg-[#00A884] hover:bg-[#00A884]/90 text-white disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Add to Cart • ${calculateTotal().toFixed(2)}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
