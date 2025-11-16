import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  CreditCard, 
  Smartphone,
  QrCode,
  Wallet,
  Plus,
  Trash2,
  Check,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';

interface SavedCard {
  id: string;
  type: 'credit' | 'debit';
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  isDefault: boolean;
}

interface UpiId {
  id: string;
  upiId: string;
  isDefault: boolean;
}

export default function PaymentMethods() {
  const navigate = useNavigate();
  const [savedCards, setSavedCards] = useState<SavedCard[]>([]);
  const [savedUpiIds, setSavedUpiIds] = useState<UpiId[]>([]);
  const [showAddCard, setShowAddCard] = useState(false);
  const [showAddUpi, setShowAddUpi] = useState(false);

  // Form states
  const [cardForm, setCardForm] = useState({
    type: 'credit' as 'credit' | 'debit',
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: ''
  });
  const [upiForm, setUpiForm] = useState({ upiId: '' });

  useEffect(() => {
    loadPaymentMethods();
  }, []);

  const loadPaymentMethods = () => {
    const cards = localStorage.getItem('savedCards');
    const upis = localStorage.getItem('savedUpiIds');
    
    if (cards) setSavedCards(JSON.parse(cards));
    if (upis) setSavedUpiIds(JSON.parse(upis));
  };

  const saveCard = () => {
    const newCard: SavedCard = {
      id: Date.now().toString(),
      type: cardForm.type,
      cardNumber: cardForm.cardNumber,
      cardholderName: cardForm.cardholderName,
      expiryDate: cardForm.expiryDate,
      isDefault: savedCards.length === 0
    };

    const updated = [...savedCards, newCard];
    setSavedCards(updated);
    localStorage.setItem('savedCards', JSON.stringify(updated));
    
    setCardForm({
      type: 'credit',
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: ''
    });
    setShowAddCard(false);
  };

  const saveUpi = () => {
    const newUpi: UpiId = {
      id: Date.now().toString(),
      upiId: upiForm.upiId,
      isDefault: savedUpiIds.length === 0
    };

    const updated = [...savedUpiIds, newUpi];
    setSavedUpiIds(updated);
    localStorage.setItem('savedUpiIds', JSON.stringify(updated));
    
    setUpiForm({ upiId: '' });
    setShowAddUpi(false);
  };

  const deleteCard = (id: string) => {
    const updated = savedCards.filter(card => card.id !== id);
    setSavedCards(updated);
    localStorage.setItem('savedCards', JSON.stringify(updated));
  };

  const deleteUpi = (id: string) => {
    const updated = savedUpiIds.filter(upi => upi.id !== id);
    setSavedUpiIds(updated);
    localStorage.setItem('savedUpiIds', JSON.stringify(updated));
  };

  const setDefaultCard = (id: string) => {
    const updated = savedCards.map(card => ({
      ...card,
      isDefault: card.id === id
    }));
    setSavedCards(updated);
    localStorage.setItem('savedCards', JSON.stringify(updated));
  };

  const setDefaultUpi = (id: string) => {
    const updated = savedUpiIds.map(upi => ({
      ...upi,
      isDefault: upi.id === id
    }));
    setSavedUpiIds(updated);
    localStorage.setItem('savedUpiIds', JSON.stringify(updated));
  };

  const maskCardNumber = (number: string) => {
    return `•••• •••• •••• ${number.slice(-4)}`;
  };

  const handleCardNumberChange = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    if (cleaned.length <= 16 && /^\d*$/.test(cleaned)) {
      setCardForm(prev => ({ ...prev, cardNumber: cleaned }));
    }
  };

  const handleExpiryChange = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 4) {
      let formatted = cleaned;
      if (cleaned.length >= 2) {
        formatted = cleaned.slice(0, 2) + '/' + cleaned.slice(2);
      }
      setCardForm(prev => ({ ...prev, expiryDate: formatted }));
    }
  };

  const paymentOptions = [
    {
      icon: CreditCard,
      title: 'Cards',
      description: 'Credit & Debit Cards',
      color: '#00A884',
      count: savedCards.length
    },
    {
      icon: Smartphone,
      title: 'UPI',
      description: 'Pay via UPI ID',
      color: '#FF8C42',
      count: savedUpiIds.length
    },
    {
      icon: QrCode,
      title: 'Scan & Pay',
      description: 'QR code payment',
      color: '#6366F1',
      count: 0
    },
    {
      icon: Wallet,
      title: 'Cash on Delivery',
      description: 'Pay when you receive',
      color: '#10B981',
      count: 0
    }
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
          <div>
            <h1>Payment Methods</h1>
            <p className="text-sm text-gray-500">Manage your payment options</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto p-4 space-y-6">
        {/* Payment Options Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {paymentOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
              >
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${option.color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: option.color }} />
                </div>
                <h3 className="text-sm mb-1">{option.title}</h3>
                <p className="text-xs text-gray-500">{option.description}</p>
                {option.count > 0 && (
                  <p className="text-xs text-[#00A884] mt-2">{option.count} saved</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Saved Cards Section */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="mb-1">Credit & Debit Cards</h2>
              <p className="text-sm text-gray-500">Save cards for faster checkout</p>
            </div>
            <button
              onClick={() => setShowAddCard(!showAddCard)}
              className="px-4 py-2 bg-[#00A884] text-white rounded-xl hover:bg-[#008f6f] transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Card
            </button>
          </div>

          {/* Add Card Form */}
          {showAddCard && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 bg-gray-50 rounded-2xl space-y-4"
            >
              <div className="flex gap-4">
                <button
                  onClick={() => setCardForm(prev => ({ ...prev, type: 'credit' }))}
                  className={`flex-1 py-3 rounded-xl border-2 transition-all ${
                    cardForm.type === 'credit'
                      ? 'border-[#00A884] bg-[#00A884]/5 text-[#00A884]'
                      : 'border-gray-200'
                  }`}
                >
                  Credit Card
                </button>
                <button
                  onClick={() => setCardForm(prev => ({ ...prev, type: 'debit' }))}
                  className={`flex-1 py-3 rounded-xl border-2 transition-all ${
                    cardForm.type === 'debit'
                      ? 'border-[#00A884] bg-[#00A884]/5 text-[#00A884]'
                      : 'border-gray-200'
                  }`}
                >
                  Debit Card
                </button>
              </div>

              <input
                type="text"
                placeholder="Card Number"
                value={cardForm.cardNumber}
                onChange={(e) => handleCardNumberChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
              />

              <input
                type="text"
                placeholder="Cardholder Name"
                value={cardForm.cardholderName}
                onChange={(e) => setCardForm(prev => ({ ...prev, cardholderName: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={cardForm.expiryDate}
                  onChange={(e) => handleExpiryChange(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={cardForm.cvv}
                  onChange={(e) => {
                    if (e.target.value.length <= 3 && /^\d*$/.test(e.target.value)) {
                      setCardForm(prev => ({ ...prev, cvv: e.target.value }));
                    }
                  }}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddCard(false)}
                  className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={saveCard}
                  disabled={!cardForm.cardNumber || !cardForm.cardholderName || !cardForm.expiryDate || !cardForm.cvv}
                  className="flex-1 px-4 py-3 bg-[#00A884] text-white rounded-xl hover:bg-[#008f6f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save Card
                </button>
              </div>
            </motion.div>
          )}

          {/* Saved Cards List */}
          {savedCards.length > 0 ? (
            <div className="space-y-3">
              {savedCards.map((card) => (
                <div
                  key={card.id}
                  className="flex items-center gap-4 p-4 bg-gradient-to-br from-[#00A884]/5 to-[#00A884]/0 border border-gray-100 rounded-2xl"
                >
                  <div className="w-12 h-12 bg-[#00A884]/10 rounded-xl flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-[#00A884]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 capitalize">{card.type} Card</p>
                    <p className="mb-1">{maskCardNumber(card.cardNumber)}</p>
                    <p className="text-xs text-gray-500">{card.cardholderName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {card.isDefault && (
                      <div className="px-3 py-1 bg-[#00A884] text-white rounded-lg flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white" />
                        <span className="text-xs">Default</span>
                      </div>
                    )}
                    {!card.isDefault && (
                      <button
                        onClick={() => setDefaultCard(card.id)}
                        className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors text-xs"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => deleteCard(card.id)}
                      className="w-9 h-9 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            !showAddCard && (
              <div className="text-center py-8 text-gray-500">
                <CreditCard className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No saved cards yet</p>
              </div>
            )
          )}
        </div>

        {/* UPI Section */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="mb-1">UPI Payments</h2>
              <p className="text-sm text-gray-500">Link your UPI ID for instant payments</p>
            </div>
            <button
              onClick={() => setShowAddUpi(!showAddUpi)}
              className="px-4 py-2 bg-[#FF8C42] text-white rounded-xl hover:bg-[#ff7a28] transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add UPI
            </button>
          </div>

          {/* Add UPI Form */}
          {showAddUpi && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 bg-gray-50 rounded-2xl space-y-4"
            >
              <input
                type="text"
                placeholder="yourname@upi"
                value={upiForm.upiId}
                onChange={(e) => setUpiForm({ upiId: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF8C42]"
              />

              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddUpi(false)}
                  className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={saveUpi}
                  disabled={!upiForm.upiId || !upiForm.upiId.includes('@')}
                  className="flex-1 px-4 py-3 bg-[#FF8C42] text-white rounded-xl hover:bg-[#ff7a28] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save UPI ID
                </button>
              </div>
            </motion.div>
          )}

          {/* Saved UPI IDs List */}
          {savedUpiIds.length > 0 ? (
            <div className="space-y-3">
              {savedUpiIds.map((upi) => (
                <div
                  key={upi.id}
                  className="flex items-center gap-4 p-4 bg-gradient-to-br from-[#FF8C42]/5 to-[#FF8C42]/0 border border-gray-100 rounded-2xl"
                >
                  <div className="w-12 h-12 bg-[#FF8C42]/10 rounded-xl flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-[#FF8C42]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">UPI ID</p>
                    <p className="mb-1">{upi.upiId}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {upi.isDefault && (
                      <div className="px-3 py-1 bg-[#FF8C42] text-white rounded-lg flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white" />
                        <span className="text-xs">Default</span>
                      </div>
                    )}
                    {!upi.isDefault && (
                      <button
                        onClick={() => setDefaultUpi(upi.id)}
                        className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors text-xs"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => deleteUpi(upi.id)}
                      className="w-9 h-9 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            !showAddUpi && (
              <div className="text-center py-8 text-gray-500">
                <Smartphone className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No UPI IDs saved yet</p>
              </div>
            )
          )}
        </div>

        {/* Other Payment Methods */}
        <div className="grid lg:grid-cols-2 gap-4">
          {/* QR Code Payment */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-[#6366F1]/10 rounded-xl flex items-center justify-center mb-3">
              <QrCode className="w-6 h-6 text-[#6366F1]" />
            </div>
            <h3 className="mb-2">Scan & Pay</h3>
            <p className="text-sm text-gray-500 mb-4">
              Scan QR code at checkout to pay instantly via any UPI app
            </p>
            <div className="px-3 py-2 bg-[#6366F1]/5 rounded-xl text-xs text-[#6366F1]">
              Available at checkout
            </div>
          </div>

          {/* Cash on Delivery */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-[#10B981]/10 rounded-xl flex items-center justify-center mb-3">
              <Wallet className="w-6 h-6 text-[#10B981]" />
            </div>
            <h3 className="mb-2">Cash on Delivery</h3>
            <p className="text-sm text-gray-500 mb-4">
              Pay with cash when your order arrives at your doorstep
            </p>
            <div className="px-3 py-2 bg-[#10B981]/5 rounded-xl text-xs text-[#10B981]">
              Available at checkout
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Check className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-blue-900 mb-1">Your payments are secure</h3>
              <p className="text-sm text-blue-700">
                All payment information is encrypted and securely stored. We never share your financial details with third parties.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
