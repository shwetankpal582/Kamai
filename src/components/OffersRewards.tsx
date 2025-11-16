import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Gift, 
  CreditCard, 
  Smartphone,
  Wallet,
  Copy,
  Check,
  Tag,
  TrendingUp,
  Star,
  Clock,
  Percent
} from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  code?: string;
  paymentMethod: 'card' | 'upi' | 'wallet' | 'all';
  minOrder: number;
  maxDiscount?: number;
  validUntil: string;
  terms: string[];
  image: string;
  featured?: boolean;
}

export default function OffersRewards() {
  const navigate = useNavigate();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'card' | 'upi' | 'wallet'>('all');

  const offers: Offer[] = [
    {
      id: '1',
      title: 'Flat ₹100 OFF on Credit Cards',
      description: 'Use any credit card and get instant discount on your order',
      discount: '₹100 OFF',
      code: 'CREDIT100',
      paymentMethod: 'card',
      minOrder: 500,
      maxDiscount: 100,
      validUntil: '2025-12-31',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVkaXQlMjBjYXJkJTIwcGF5bWVudHxlbnwxfHx8fDE3NjMyOTU1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      terms: [
        'Valid on orders above ₹500',
        'Maximum discount: ₹100',
        'Valid for credit card payments only',
        'One-time use per user',
        'Cannot be combined with other offers'
      ],
      featured: true
    },
    {
      id: '2',
      title: '20% Cashback on UPI',
      description: 'Pay via UPI and get 20% cashback directly to your account',
      discount: '20% Cashback',
      code: 'UPI20',
      paymentMethod: 'upi',
      minOrder: 300,
      maxDiscount: 150,
      validUntil: '2025-11-30',
      image: 'https://images.unsplash.com/photo-1607609972246-a14762f20d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwYXltZW50JTIwdXBpfGVufDF8fHx8MTc2MzI5NTYxM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      terms: [
        'Valid on orders above ₹300',
        'Maximum cashback: ₹150',
        'Cashback credited within 24 hours',
        'Valid for UPI payments only',
        'Applicable 3 times per month'
      ],
      featured: true
    },
    {
      id: '3',
      title: 'Debit Card Special',
      description: 'Get ₹75 OFF when you pay using your debit card',
      discount: '₹75 OFF',
      code: 'DEBIT75',
      paymentMethod: 'card',
      minOrder: 400,
      maxDiscount: 75,
      validUntil: '2025-12-15',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVkaXQlMjBjYXJkJTIwcGF5bWVudHxlbnwxfHx8fDE3NjMyOTU1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      terms: [
        'Valid on orders above ₹400',
        'Fixed discount of ₹75',
        'Valid for debit card payments only',
        'Valid once per week',
        'Bank processing charges may apply'
      ]
    },
    {
      id: '4',
      title: 'Digital Wallet Bonus',
      description: 'Use digital wallets and get extra 15% off on your order',
      discount: '15% OFF',
      code: 'WALLET15',
      paymentMethod: 'wallet',
      minOrder: 250,
      maxDiscount: 100,
      validUntil: '2025-11-20',
      image: 'https://images.unsplash.com/photo-1583964970061-1b98019f2376?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXNoYmFjayUyMHJld2FyZHxlbnwxfHx8fDE3NjMyOTU2MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      terms: [
        'Valid on orders above ₹250',
        'Maximum discount: ₹100',
        'Applicable on wallet payments',
        'Valid twice per user',
        'Check wallet balance before ordering'
      ]
    },
    {
      id: '5',
      title: 'First Order Mega Deal',
      description: 'New users get 50% OFF on first order with any payment method',
      discount: '50% OFF',
      code: 'FIRST50',
      paymentMethod: 'all',
      minOrder: 199,
      maxDiscount: 200,
      validUntil: '2025-12-31',
      image: 'https://images.unsplash.com/photo-1583964970061-1b98019f2376?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXNoYmFjayUyMHJld2FyZHxlbnwxfHx8fDE3NjMyOTU2MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      terms: [
        'Valid for new users only',
        'Minimum order value: ₹199',
        'Maximum discount: ₹200',
        'Valid on all payment methods',
        'One-time use only'
      ],
      featured: true
    },
    {
      id: '6',
      title: 'Weekend Credit Card Offer',
      description: 'Enjoy ₹120 OFF on weekends with credit card payments',
      discount: '₹120 OFF',
      code: 'WEEKEND120',
      paymentMethod: 'card',
      minOrder: 600,
      maxDiscount: 120,
      validUntil: '2025-11-30',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVkaXQlMjBjYXJkJTIwcGF5bWVudHxlbnwxfHx8fDE3NjMyOTU1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      terms: [
        'Valid on Saturday and Sunday only',
        'Minimum order: ₹600',
        'Credit cards only',
        'Limited to 2 uses per weekend',
        'Offer auto-applies at checkout'
      ]
    }
  ];

  const copyCode = async (code: string) => {
    try {
      // Try modern clipboard API first
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
        return;
      }
    } catch (err) {
      // Silently fail and try fallback method
    }

    // Fallback method for older browsers or non-secure contexts
    try {
      const textArea = document.createElement('textarea');
      textArea.value = code;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand('copy');
      textArea.remove();
      
      if (successful) {
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
      }
    } catch (err) {
      // Even if copy fails, show visual feedback
      // User can still see the code and copy it manually
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    }
  };

  const filteredOffers = selectedFilter === 'all' 
    ? offers 
    : offers.filter(offer => offer.paymentMethod === selectedFilter || offer.paymentMethod === 'all');

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'card':
        return CreditCard;
      case 'upi':
        return Smartphone;
      case 'wallet':
        return Wallet;
      default:
        return Tag;
    }
  };

  const getPaymentMethodColor = (method: string) => {
    switch (method) {
      case 'card':
        return '#00A884';
      case 'upi':
        return '#FF8C42';
      case 'wallet':
        return '#6366F1';
      default:
        return '#10B981';
    }
  };

  const filters = [
    { id: 'all', label: 'All Offers', icon: Gift },
    { id: 'card', label: 'Cards', icon: CreditCard },
    { id: 'upi', label: 'UPI', icon: Smartphone },
    { id: 'wallet', label: 'Wallet', icon: Wallet }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20">
      {/* Header */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1>Offers & Rewards</h1>
            <p className="text-sm text-gray-500">{filteredOffers.length} offers available</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-[#FF8C42] to-[#FF6B35] rounded-xl flex items-center justify-center">
            <Gift className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto p-4 space-y-6">
        {/* Filters */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id as any)}
                className={`px-4 py-2.5 rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
                  selectedFilter === filter.id
                    ? 'bg-[#00A884] text-white shadow-lg'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-[#00A884]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-[#00A884]/10 to-[#00A884]/5 rounded-2xl p-4 border border-[#00A884]/20"
          >
            <TrendingUp className="w-8 h-8 text-[#00A884] mb-2" />
            <p className="text-2xl mb-1 text-[#00A884]">₹450</p>
            <p className="text-xs text-gray-600">Saved This Month</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-[#FF8C42]/10 to-[#FF8C42]/5 rounded-2xl p-4 border border-[#FF8C42]/20"
          >
            <Star className="w-8 h-8 text-[#FF8C42] mb-2" />
            <p className="text-2xl mb-1 text-[#FF8C42]">12</p>
            <p className="text-xs text-gray-600">Offers Used</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-2xl p-4 border border-purple-500/20"
          >
            <Percent className="w-8 h-8 text-purple-600 mb-2" />
            <p className="text-2xl mb-1 text-purple-600">18%</p>
            <p className="text-xs text-gray-600">Avg. Discount</p>
          </motion.div>
        </div>

        {/* Featured Offers */}
        {selectedFilter === 'all' && (
          <div>
            <h2 className="mb-4">Featured Offers</h2>
            <div className="grid lg:grid-cols-2 gap-4">
              {offers.filter(offer => offer.featured).map((offer, index) => {
                const Icon = getPaymentMethodIcon(offer.paymentMethod);
                const color = getPaymentMethodColor(offer.paymentMethod);
                return (
                  <motion.div
                    key={offer.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <div className="relative h-32 overflow-hidden">
                      <ImageWithFallback
                        src={offer.image}
                        alt={offer.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                        <div className="flex items-center gap-2">
                          <div 
                            className="px-3 py-1 rounded-lg flex items-center gap-1.5"
                            style={{ backgroundColor: `${color}` }}
                          >
                            <Icon className="w-3.5 h-3.5 text-white" />
                            <span className="text-xs text-white font-medium">{offer.discount}</span>
                          </div>
                        </div>
                        <div className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-lg">
                          <span className="text-xs text-white">★ Featured</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="mb-1">{offer.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{offer.description}</p>
                      
                      {offer.code && (
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex-1 px-3 py-2 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                            <p className="text-sm font-mono">{offer.code}</p>
                          </div>
                          <button
                            onClick={() => copyCode(offer.code!)}
                            className="px-4 py-2 bg-[#00A884] text-white rounded-lg hover:bg-[#008f6f] transition-colors flex items-center gap-2"
                          >
                            {copiedCode === offer.code ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span className="text-sm">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span className="text-sm">Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Valid till {new Date(offer.validUntil).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Tag className="w-3.5 h-3.5" />
                          <span>Min ₹{offer.minOrder}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* All Offers */}
        <div>
          <h2 className="mb-4">
            {selectedFilter === 'all' ? 'All Offers' : `${filters.find(f => f.id === selectedFilter)?.label} Offers`}
          </h2>
          <div className="space-y-4">
            {filteredOffers.map((offer, index) => {
              const Icon = getPaymentMethodIcon(offer.paymentMethod);
              const color = getPaymentMethodColor(offer.paymentMethod);
              return (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-4">
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={offer.image}
                        alt={offer.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="mb-1">{offer.title}</h3>
                          <p className="text-sm text-gray-600">{offer.description}</p>
                        </div>
                        <div 
                          className="px-3 py-1.5 rounded-lg flex items-center gap-1.5 ml-2"
                          style={{ backgroundColor: `${color}15` }}
                        >
                          <Icon className="w-4 h-4" style={{ color }} />
                          <span className="text-sm" style={{ color }}>{offer.discount}</span>
                        </div>
                      </div>

                      {offer.code && (
                        <div className="flex items-center gap-2 mb-2">
                          <div className="px-3 py-1.5 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                            <p className="text-sm font-mono">{offer.code}</p>
                          </div>
                          <button
                            onClick={() => copyCode(offer.code!)}
                            className="px-3 py-1.5 bg-[#00A884] text-white rounded-lg hover:bg-[#008f6f] transition-colors flex items-center gap-1.5"
                          >
                            {copiedCode === offer.code ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      )}

                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Till {new Date(offer.validUntil).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Tag className="w-3.5 h-3.5" />
                          <span>Min ₹{offer.minOrder}</span>
                        </div>
                        {offer.maxDiscount && (
                          <div className="flex items-center gap-1">
                            <Percent className="w-3.5 h-3.5" />
                            <span>Max ₹{offer.maxDiscount}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Terms & Conditions */}
                  <details className="mt-3 pt-3 border-t border-gray-100">
                    <summary className="text-sm text-gray-600 cursor-pointer hover:text-[#00A884] transition-colors">
                      Terms & Conditions
                    </summary>
                    <ul className="mt-2 space-y-1 text-xs text-gray-500 pl-4">
                      {offer.terms.map((term, i) => (
                        <li key={i} className="list-disc">{term}</li>
                      ))}
                    </ul>
                  </details>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}