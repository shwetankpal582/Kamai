import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, ChevronDown, Plus } from 'lucide-react';
import { Input } from './ui/input';
import MiniLocationPicker from './MiniLocationPicker';
import { AnimatePresence } from 'motion/react';

interface TopNavbarProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  showSearch?: boolean;
  fullWidth?: boolean;
}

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

export default function TopNavbar({ searchQuery = '', onSearchChange, showSearch = true, fullWidth = false }: TopNavbarProps) {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [isAddressDropdownOpen, setIsAddressDropdownOpen] = useState(false);
  const [showMiniMap, setShowMiniMap] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadAddresses();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsAddressDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const loadAddresses = () => {
    const saved = localStorage.getItem('savedAddresses');
    if (saved) {
      const parsedAddresses = JSON.parse(saved);
      setAddresses(parsedAddresses);
      
      // Load current/default address
      const currentAddr = localStorage.getItem('currentAddress');
      if (currentAddr) {
        setSelectedAddress(JSON.parse(currentAddr));
      } else {
        const defaultAddr = parsedAddresses.find((a: Address) => a.isDefault);
        setSelectedAddress(defaultAddr || parsedAddresses[0]);
      }
    }
  };

  const handleAddressSelect = (address: Address) => {
    setSelectedAddress(address);
    localStorage.setItem('currentAddress', JSON.stringify(address));
    setIsAddressDropdownOpen(false);
  };

  const handleLocationSelect = (lat: number, lng: number, address?: string) => {
    // Create temporary address from location
    const tempAddress: Address = {
      id: 'temp',
      type: 'other',
      label: 'Current Location',
      line1: address || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      lat,
      lng,
      isDefault: false
    };
    setSelectedAddress(tempAddress);
    localStorage.setItem('currentAddress', JSON.stringify(tempAddress));
    setShowMiniMap(false);
  };

  return (
    <div className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Address Selector - Full width when fullWidth is true, otherwise 3/10 width */}
          <div className={fullWidth ? "w-full relative" : "w-[30%] relative"} ref={dropdownRef}>
            <button
              onClick={() => setIsAddressDropdownOpen(!isAddressDropdownOpen)}
              className="w-full flex items-center gap-2 px-3 py-2.5 bg-[#F9FAFB] rounded-xl hover:bg-gray-100 transition-colors"
            >
              <MapPin className="w-5 h-5 text-[#00A884] flex-shrink-0" />
              <div className="flex-1 text-left overflow-hidden">
                <p className="text-xs text-[#4F4F4F]">Deliver to</p>
                <p className="text-sm text-[#1A1A1A] truncate">{selectedAddress?.label || 'Select Address'}</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-[#4F4F4F] flex-shrink-0 transition-transform ${isAddressDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown */}
            {isAddressDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
                {/* Pinpoint on Map Option */}
                <button
                  onClick={() => {
                    setShowMiniMap(true);
                    setIsAddressDropdownOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left bg-[#00A884]/5 hover:bg-[#00A884]/10 transition-colors border-b border-gray-100"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#00A884] rounded-lg flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#00A884] font-medium">Use Current Location</p>
                      <p className="text-xs text-gray-500">Pinpoint on map</p>
                    </div>
                  </div>
                </button>

                {/* Saved Addresses */}
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    onClick={() => handleAddressSelect(addr)}
                    className={`w-full px-4 py-3 text-left hover:bg-[#F9FAFB] transition-colors ${
                      selectedAddress?.id === addr.id ? 'bg-[#00A884]/5' : ''
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#00A884] mt-0.5 flex-shrink-0" />
                      <div className="flex-1 overflow-hidden">
                        <p className="text-sm text-[#1A1A1A]">{addr.label}</p>
                        <p className="text-xs text-[#4F4F4F] truncate">{addr.line1}</p>
                      </div>
                    </div>
                  </button>
                ))}
                
                {/* Add New Address */}
                <button 
                  onClick={() => {
                    navigate('/addresses');
                    setIsAddressDropdownOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left border-t border-gray-100 hover:bg-[#F9FAFB] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Plus className="w-4 h-4 text-[#00A884]" />
                    <span className="text-sm text-[#00A884]">Add New Address</span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Search Bar - 7/10 width */}
          {showSearch && (
            <div className="w-[70%] relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4F4F4F]" />
              <Input
                type="text"
                placeholder="Search for restaurants, cuisines, or dishes..."
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                className="pl-12 h-11 bg-[#F9FAFB] border-0 rounded-xl"
              />
            </div>
          )}
        </div>
      </div>

      {/* Mini Location Picker */}
      <AnimatePresence>
        {showMiniMap && (
          <MiniLocationPicker
            onLocationSelect={handleLocationSelect}
            onClose={() => setShowMiniMap(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}