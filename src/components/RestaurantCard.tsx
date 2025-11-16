import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Restaurant {
  id: number;
  name: string;
  image: string;
  cuisines: string[];
  rating: number;
  deliveryTime: string;
  offer: string | null;
  isOpen: boolean;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
  compact?: boolean;
}

export default function RestaurantCard({ restaurant, compact = false }: RestaurantCardProps) {
  if (compact) {
    return (
      <Link to={`/restaurant/${restaurant.id}`}>
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
          <div className="relative">
            <ImageWithFallback
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-32 object-cover"
            />
            {restaurant.offer && (
              <div className="absolute top-2 left-2 bg-[#FF8C42] text-white px-2 py-0.5 rounded-lg text-xs">
                {restaurant.offer}
              </div>
            )}
          </div>
          <div className="p-3">
            <h4 className="text-[#1A1A1A] text-sm mb-1 truncate">{restaurant.name}</h4>
            <p className="text-xs text-[#4F4F4F] mb-2 truncate">
              {restaurant.cuisines.join(', ')}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#FF8C42] text-[#FF8C42]" />
                <span className="text-xs text-[#1A1A1A]">{restaurant.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-[#4F4F4F]">
                <Clock className="w-3 h-3" />
                <span className="text-xs">{restaurant.deliveryTime}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="relative">
          <ImageWithFallback
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-48 object-cover"
          />
          {restaurant.offer && (
            <div className="absolute top-3 left-3 bg-[#FF8C42] text-white px-3 py-1 rounded-lg text-xs">
              {restaurant.offer}
            </div>
          )}
          <div className={`absolute top-3 right-3 ${restaurant.isOpen ? 'bg-[#00A884]' : 'bg-gray-500'} text-white px-3 py-1 rounded-lg text-xs`}>
            {restaurant.isOpen ? 'Open' : 'Closed'}
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-[#1A1A1A] mb-2">{restaurant.name}</h3>
          <p className="text-sm text-[#4F4F4F] mb-3">
            {restaurant.cuisines.join(', ')}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-[#FF8C42] text-[#FF8C42]" />
              <span className="text-sm text-[#1A1A1A]">{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-[#4F4F4F]">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{restaurant.deliveryTime}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}