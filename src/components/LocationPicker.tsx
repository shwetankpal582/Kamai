import { useState, useEffect } from 'react';
import { MapPin, Navigation, ChevronLeft, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface LocationPickerProps {
  initialLat: number;
  initialLng: number;
  onLocationSelect: (lat: number, lng: number, address?: string) => void;
  onClose: () => void;
  isMiniMap?: boolean;
}

export default function LocationPicker({ 
  initialLat, 
  initialLng, 
  onLocationSelect, 
  onClose,
  isMiniMap = false 
}: LocationPickerProps) {
  const [location, setLocation] = useState({ lat: initialLat, lng: initialLng });
  const [address, setAddress] = useState('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  useEffect(() => {
    // Simulate reverse geocoding to get address from coordinates
    reverseGeocode(location.lat, location.lng);
  }, [location]);

  const reverseGeocode = (lat: number, lng: number) => {
    // Mock address generation based on coordinates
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
          // Fallback to a default location (New York City)
          const fallbackLocation = {
            lat: 40.7589 + (Math.random() - 0.5) * 0.01,
            lng: -73.9851 + (Math.random() - 0.5) * 0.01
          };
          setLocation(fallbackLocation);
          setIsLoadingLocation(false);
        }
      );
    } else {
      setIsLoadingLocation(false);
      alert('Geolocation is not supported by your browser');
    }
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert click position to lat/lng (mock calculation)
    const newLat = location.lat + (0.5 - y / rect.height) * 0.02;
    const newLng = location.lng + (x / rect.width - 0.5) * 0.02;
    
    setLocation({ lat: newLat, lng: newLng });
  };

  const handleConfirm = () => {
    onLocationSelect(location.lat, location.lng, address);
  };

  return (
    <div className={`${isMiniMap ? '' : 'fixed inset-0 z-50'} bg-white flex flex-col`}>
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center gap-3">
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h2 className="font-medium">Select Location</h2>
          <p className="text-xs text-gray-500">Pinpoint your exact location</p>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative overflow-hidden bg-gray-100">
        {/* Mock Google Map */}
        <div 
          className="w-full h-full relative cursor-crosshair"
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
          {/* Mock Roads */}
          <div className="absolute top-1/4 left-0 right-0 h-2 bg-white/30" />
          <div className="absolute top-1/2 left-0 right-0 h-3 bg-white/40" />
          <div className="absolute top-3/4 left-0 right-0 h-2 bg-white/30" />
          <div className="absolute left-1/4 top-0 bottom-0 w-2 bg-white/30" />
          <div className="absolute left-1/2 top-0 bottom-0 w-3 bg-white/40" />
          <div className="absolute left-3/4 top-0 bottom-0 w-2 bg-white/30" />

          {/* Mock Buildings */}
          <div className="absolute top-1/3 left-1/3 w-12 h-12 bg-gray-400/30 rounded shadow-sm" />
          <div className="absolute top-1/4 right-1/3 w-16 h-16 bg-gray-400/30 rounded shadow-sm" />
          <div className="absolute bottom-1/3 left-1/4 w-14 h-14 bg-gray-400/30 rounded shadow-sm" />
          <div className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-gray-400/30 rounded shadow-sm" />

          {/* Mock Parks */}
          <div className="absolute top-1/5 left-1/5 w-20 h-20 bg-green-400/20 rounded-full" />
          <div className="absolute bottom-1/5 right-1/5 w-24 h-24 bg-green-400/20 rounded-full" />

          {/* Center Pin */}
          <motion.div
            key={`${location.lat}-${location.lng}`}
            initial={{ scale: 0, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <MapPin className="w-12 h-12 text-[#00A884] drop-shadow-lg fill-[#00A884]/20" />
            </motion.div>
          </motion.div>

          {/* Center Crosshair */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="w-1 h-8 bg-[#00A884]/30 absolute -top-8 left-1/2 -translate-x-1/2" />
            <div className="w-1 h-8 bg-[#00A884]/30 absolute top-4 left-1/2 -translate-x-1/2" />
            <div className="w-8 h-1 bg-[#00A884]/30 absolute top-1/2 -translate-y-1/2 -left-8" />
            <div className="w-8 h-1 bg-[#00A884]/30 absolute top-1/2 -translate-y-1/2 left-4" />
          </div>

          {/* Mock Google Maps watermark */}
          <div className="absolute bottom-2 right-2 text-xs text-gray-600 bg-white/80 px-2 py-1 rounded">
            Map Preview
          </div>
        </div>

        {/* Current Location Button */}
        <button
          onClick={getCurrentLocation}
          disabled={isLoadingLocation}
          className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50"
        >
          {isLoadingLocation ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <Navigation className="w-5 h-5 text-[#00A884]" />
            </motion.div>
          ) : (
            <Navigation className="w-5 h-5 text-[#00A884]" />
          )}
        </button>
      </div>

      {/* Address Info & Confirm */}
      <div className="bg-white border-t border-gray-100 p-4 space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-[#00A884]/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-[#00A884]" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">Selected Location</p>
            <p className="font-medium">{address}</p>
            <p className="text-xs text-gray-400 mt-1">
              {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
            </p>
          </div>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full py-4 bg-[#00A884] text-white rounded-xl hover:bg-[#008f6f] transition-colors flex items-center justify-center gap-2"
        >
          <Check className="w-5 h-5" />
          Confirm Location
        </button>
      </div>
    </div>
  );
}
