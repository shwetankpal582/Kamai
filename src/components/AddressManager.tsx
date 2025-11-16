import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Home, Briefcase, Heart, Plus, Edit2, Trash2, ChevronLeft, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LocationPicker from './LocationPicker';

interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  label: string;
  line1: string;
  line2?: string;
  landmark?: string;
  lat: number;
  lng: number;
  isDefault: boolean;
}

const ADDRESS_TYPES = [
  { value: 'home', label: 'Home', icon: Home },
  { value: 'work', label: 'Work', icon: Briefcase },
  { value: 'other', label: 'Other', icon: Heart }
];

export default function AddressManager() {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [formData, setFormData] = useState({
    type: 'home' as 'home' | 'work' | 'other',
    label: '',
    line1: '',
    line2: '',
    landmark: '',
    lat: 0,
    lng: 0,
    isDefault: false
  });

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = () => {
    const saved = localStorage.getItem('savedAddresses');
    if (saved) {
      setAddresses(JSON.parse(saved));
    } else {
      // Load example addresses
      const exampleAddresses: Address[] = [
        {
          id: '1',
          type: 'home',
          label: 'Home',
          line1: '123 Oak Street, Apartment 4B',
          line2: 'Green Valley Complex',
          landmark: 'Near Central Park',
          lat: 40.7589,
          lng: -73.9851,
          isDefault: true
        },
        {
          id: '2',
          type: 'work',
          label: 'Office',
          line1: '456 Business Plaza, Floor 12',
          line2: 'Tech Tower',
          landmark: 'Opposite Metro Station',
          lat: 40.7614,
          lng: -73.9776,
          isDefault: false
        },
        {
          id: '3',
          type: 'other',
          label: "Mom's Place",
          line1: '789 Maple Avenue',
          line2: 'Sunset Gardens',
          landmark: 'Behind City Mall',
          lat: 40.7489,
          lng: -73.9680,
          isDefault: false
        }
      ];
      setAddresses(exampleAddresses);
      localStorage.setItem('savedAddresses', JSON.stringify(exampleAddresses));
    }
  };

  const handleSaveAddress = () => {
    if (!formData.line1 || !formData.lat || !formData.lng) {
      alert('Please fill in address details and select location on map');
      return;
    }

    const newAddress: Address = {
      id: editingAddress?.id || Date.now().toString(),
      type: formData.type,
      label: formData.label || ADDRESS_TYPES.find(t => t.value === formData.type)?.label || 'Address',
      line1: formData.line1,
      line2: formData.line2,
      landmark: formData.landmark,
      lat: formData.lat,
      lng: formData.lng,
      isDefault: formData.isDefault
    };

    let updatedAddresses;
    if (editingAddress) {
      updatedAddresses = addresses.map(addr => addr.id === editingAddress.id ? newAddress : addr);
    } else {
      updatedAddresses = [...addresses, newAddress];
    }

    // If this is set as default, unset others
    if (newAddress.isDefault) {
      updatedAddresses = updatedAddresses.map(addr => ({
        ...addr,
        isDefault: addr.id === newAddress.id
      }));
    }

    setAddresses(updatedAddresses);
    localStorage.setItem('savedAddresses', JSON.stringify(updatedAddresses));
    
    // Also update current delivery address
    if (newAddress.isDefault) {
      localStorage.setItem('currentAddress', JSON.stringify(newAddress));
    }

    resetForm();
  };

  const handleDeleteAddress = (id: string) => {
    if (confirm('Are you sure you want to delete this address?')) {
      const updatedAddresses = addresses.filter(addr => addr.id !== id);
      setAddresses(updatedAddresses);
      localStorage.setItem('savedAddresses', JSON.stringify(updatedAddresses));
    }
  };

  const handleSetDefault = (id: string) => {
    const updatedAddresses = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    }));
    setAddresses(updatedAddresses);
    localStorage.setItem('savedAddresses', JSON.stringify(updatedAddresses));
    
    const defaultAddr = updatedAddresses.find(addr => addr.id === id);
    if (defaultAddr) {
      localStorage.setItem('currentAddress', JSON.stringify(defaultAddr));
    }
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setFormData({
      type: address.type,
      label: address.label,
      line1: address.line1,
      line2: address.line2 || '',
      landmark: address.landmark || '',
      lat: address.lat,
      lng: address.lng,
      isDefault: address.isDefault
    });
    setShowAddForm(true);
  };

  const handleLocationSelect = (lat: number, lng: number, address?: string) => {
    setFormData(prev => ({
      ...prev,
      lat,
      lng,
      line1: address || prev.line1
    }));
    setShowLocationPicker(false);
  };

  const resetForm = () => {
    setShowAddForm(false);
    setEditingAddress(null);
    setFormData({
      type: 'home',
      label: '',
      line1: '',
      line2: '',
      landmark: '',
      lat: 0,
      lng: 0,
      isDefault: false
    });
  };

  const getTypeIcon = (type: string) => {
    const typeData = ADDRESS_TYPES.find(t => t.value === type);
    return typeData ? typeData.icon : Home;
  };

  if (showLocationPicker) {
    return (
      <LocationPicker
        initialLat={formData.lat || 40.7589}
        initialLng={formData.lng || -73.9851}
        onLocationSelect={handleLocationSelect}
        onClose={() => setShowLocationPicker(false)}
      />
    );
  }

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
          <h1 className="flex-1">Saved Addresses</h1>
          <button
            onClick={() => setShowAddForm(true)}
            className="p-2 bg-[#00A884] text-white rounded-xl hover:bg-[#008f6f] transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Addresses List */}
      <div className="max-w-[1400px] mx-auto px-4 py-4 space-y-3">
        {addresses.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-gray-500 mb-2">No saved addresses</h3>
            <p className="text-sm text-gray-400 mb-4">Add your first address to get started</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="px-6 py-3 bg-[#00A884] text-white rounded-xl"
            >
              Add Address
            </button>
          </div>
        ) : (
          addresses.map((address) => {
            const Icon = getTypeIcon(address.type);
            return (
              <motion.div
                key={address.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#00A884]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#00A884]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{address.label}</h3>
                      {address.isDefault && (
                        <span className="px-2 py-0.5 bg-[#00A884] text-white text-xs rounded-md">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{address.line1}</p>
                    {address.line2 && (
                      <p className="text-sm text-gray-600">{address.line2}</p>
                    )}
                    {address.landmark && (
                      <p className="text-xs text-gray-400 mt-1">Landmark: {address.landmark}</p>
                    )}
                    
                    <div className="flex items-center gap-2 mt-3">
                      {!address.isDefault && (
                        <button
                          onClick={() => handleSetDefault(address.id)}
                          className="text-xs text-[#00A884] hover:underline"
                        >
                          Set as default
                        </button>
                      )}
                      <button
                        onClick={() => handleEditAddress(address)}
                        className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteAddress(address.id)}
                        className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Add/Edit Address Form Modal */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end lg:items-center justify-center"
            onClick={resetForm}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-white w-full lg:max-w-2xl lg:rounded-2xl rounded-t-3xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Form Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 px-4 py-4 flex items-center justify-between">
                <h2>{editingAddress ? 'Edit Address' : 'Add New Address'}</h2>
                <button
                  onClick={resetForm}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <div className="p-4 space-y-4">
                {/* Address Type */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Address Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {ADDRESS_TYPES.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.value}
                          onClick={() => setFormData(prev => ({ ...prev, type: type.value as any }))}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            formData.type === type.value
                              ? 'border-[#00A884] bg-[#00A884]/5'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <Icon className={`w-5 h-5 mx-auto mb-1 ${
                            formData.type === type.value ? 'text-[#00A884]' : 'text-gray-400'
                          }`} />
                          <span className="text-sm">{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Label (for 'other' type) */}
                {formData.type === 'other' && (
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Label (Optional)</label>
                    <input
                      type="text"
                      value={formData.label}
                      onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
                      placeholder="e.g., Friend's Place, Gym"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                    />
                  </div>
                )}

                {/* Location Picker Button */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Location on Map *</label>
                  <button
                    onClick={() => setShowLocationPicker(true)}
                    className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#00A884] transition-colors text-left"
                  >
                    {formData.lat && formData.lng ? (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-[#00A884]" />
                        <div>
                          <p className="text-sm font-medium text-[#00A884]">Location Selected</p>
                          <p className="text-xs text-gray-500">Tap to change location</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Select on Map</p>
                          <p className="text-xs text-gray-400">Pinpoint your exact location</p>
                        </div>
                      </div>
                    )}
                  </button>
                </div>

                {/* Address Line 1 */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Flat / House No / Building *</label>
                  <input
                    type="text"
                    value={formData.line1}
                    onChange={(e) => setFormData(prev => ({ ...prev, line1: e.target.value }))}
                    placeholder="e.g., 123 Oak Street, Apt 4B"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                  />
                </div>

                {/* Address Line 2 */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Area / Locality (Optional)</label>
                  <input
                    type="text"
                    value={formData.line2}
                    onChange={(e) => setFormData(prev => ({ ...prev, line2: e.target.value }))}
                    placeholder="e.g., Green Valley Complex"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                  />
                </div>

                {/* Landmark */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Nearby Landmark (Optional)</label>
                  <input
                    type="text"
                    value={formData.landmark}
                    onChange={(e) => setFormData(prev => ({ ...prev, landmark: e.target.value }))}
                    placeholder="e.g., Near Central Park"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00A884]"
                  />
                </div>

                {/* Set as Default */}
                <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isDefault}
                    onChange={(e) => setFormData(prev => ({ ...prev, isDefault: e.target.checked }))}
                    className="w-5 h-5 rounded border-gray-300 text-[#00A884] focus:ring-[#00A884]"
                  />
                  <span className="text-sm">Set as default address</span>
                </label>

                {/* Save Button */}
                <button
                  onClick={handleSaveAddress}
                  className="w-full py-4 bg-[#00A884] text-white rounded-xl hover:bg-[#008f6f] transition-colors"
                >
                  {editingAddress ? 'Update Address' : 'Save Address'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
