import { useState, useEffect } from 'react';
import { MapPin, Navigation, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MiniLocationPickerProps {
  onLocationSelect: (lat: number, lng: number, address?: string) => void;
  onClose: () => void;
}

export default function MiniLocationPicker({ onLocationSelect, onClose }: MiniLocationPickerProps) {
  const [location, setLocation] = useState({ lat: 40.7589, lng: -73.9851 });
  const [address, setAddress] = useState('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  useEffect(() => {
    reverseGeocode(location.lat, location.lng);
  }, [location]);

  const reverseGeocode = (lat: number, lng: number) => {
    const streets = ['Oak Street', 'Maple Avenue', 'Pine Road', 'Elm Boulevard', 'Cedar Lane'];
    const areas = ['Downtown', 'Uptown', 'Midtown', 'East Side', 'West Side'];
    const randomStreet = streets[Math.floor(Math.random() * streets.length)];
    const randomArea = areas[Math.floor(Math.random() * areas.length)];
    const streetNum = Math.floor(Math.random() * 500) + 100;
    
    setAddress(`${streetNum} ${randomStreet}, ${randomArea}`);
  };

  const getCurrentLocation = () => {
    setIsLoadingLocation(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setLocation(newLocation);
          setIsLoadingLocation(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          const fallbackLocation = {
            lat: 40.7589 + (Math.random() - 0.5) * 0.01,
            lng: -73.9851 + (Math.random() - 0.5) * 0.01
          };
          setLocation(fallbackLocation);
          setIsLoadingLocation(false);
          setLocationError('Unable to get your current location. Using a fallback location.');
        }
      );
    } else {
      setIsLoadingLocation(false);
      setLocationError('Geolocation is not supported by your browser.');
    }
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newLat = location.lat + (0.5 - y / rect.height) * 0.01;
    const newLng = location.lng + (x / rect.width - 0.5) * 0.01;
    
    setLocation({ lat: newLat, lng: newLng });
  };

  const handleConfirm = () => {
    onLocationSelect(location.lat, location.lng, address);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-end lg:items-center justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-white w-full lg:max-w-md lg:rounded-2xl rounded-t-3xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
          <h3 className="font-medium">Select Delivery Location</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mini Map */}
        <div 
          className="w-full h-64 relative cursor-crosshair bg-gray-100"
          onClick={handleMapClick}
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)
            `,
            backgroundColor: '#E8F4F1',
            backgroundSize: '50px 50px'
          }}
        >
          {/* Mock Elements */}
          <div className="absolute top-1/3 left-0 right-0 h-2 bg-white/30" />
          <div className="absolute left-1/2 top-0 bottom-0 w-2 bg-white/30" />
          <div className="absolute top-1/4 left-1/3 w-10 h-10 bg-gray-400/30 rounded shadow-sm" />
          <div className="absolute bottom-1/3 right-1/3 w-12 h-12 bg-gray-400/30 rounded shadow-sm" />
          <div className="absolute top-1/5 right-1/5 w-16 h-16 bg-green-400/20 rounded-full" />

          {/* Center Pin */}
          <motion.div
            key={`${location.lat}-${location.lng}`}
            initial={{ scale: 0, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <MapPin className="w-10 h-10 text-[#00A884] drop-shadow-lg fill-[#00A884]/20" />
            </motion.div>
          </motion.div>

          {/* Current Location Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              getCurrentLocation();
            }}
            disabled={isLoadingLocation}
            className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow disabled:opacity-50"
          >
            {isLoadingLocation ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              >
                <Navigation className="w-4 h-4 text-[#00A884]" />
              </motion.div>
            ) : (
              <Navigation className="w-4 h-4 text-[#00A884]" />
            )}
          </button>
        </div>

        {/* Address Display & Actions */}
        <div className="p-4 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#00A884]/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-[#00A884]" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-1">Current Location</p>
              <p className="text-sm font-medium">{address}</p>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full py-3 bg-[#00A884] text-white rounded-xl hover:bg-[#008f6f] transition-colors"
          >
            Confirm & Deliver Here
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}