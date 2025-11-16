import { Plus, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { useState, useEffect } from 'react';

interface DishCardProps {
  dish: {
    id: number;
    name: string;
    description: string;
    price: number;
    gst: number;
    isVeg: boolean;
    image: string;
  };
  restaurantId: number;
  restaurantName: string;
  onAddClick: () => void;
}

export default function DishCard({ dish, restaurantId, restaurantName, onAddClick }: DishCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Check if item is in favorites
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      const favorites = JSON.parse(savedFavorites);
      setIsFavorite(favorites.some((fav: any) => fav.id === dish.id));
    }
  }, [dish.id]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const savedFavorites = localStorage.getItem('favorites');
    let favorites = savedFavorites ? JSON.parse(savedFavorites) : [];

    if (isFavorite) {
      // Remove from favorites
      favorites = favorites.filter((fav: any) => fav.id !== dish.id);
    } else {
      // Add to favorites
      favorites.push({
        ...dish,
        restaurantId,
        restaurantName
      });
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex gap-4 relative">
      <div className="flex-1">
        <div className="flex items-start gap-2 mb-2">
          <div className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center ${
            dish.isVeg ? 'border-green-600' : 'border-red-600'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              dish.isVeg ? 'bg-green-600' : 'bg-red-600'
            }`} />
          </div>
          <div className="flex-1">
            <h3 className="text-[#1A1A1A]">{dish.name}</h3>
          </div>
        </div>
        <p className="text-sm text-[#4F4F4F] mb-3 line-clamp-2">{dish.description}</p>
        <div className="flex items-center gap-2">
          <p className="text-[#1A1A1A]">${dish.price.toFixed(2)}</p>
          <span className="text-xs text-[#4F4F4F]">+ {dish.gst}% GST</span>
        </div>
        <Button
          onClick={onAddClick}
          className="mt-3 h-9 px-6 bg-[#00A884] hover:bg-[#00A884]/90 text-white"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add
        </Button>
      </div>
      <div className="w-24 h-24 flex-shrink-0 relative">
        <ImageWithFallback
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover rounded-xl"
        />
        <button
          onClick={toggleFavorite}
          className={`absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center shadow-md transition-all ${
            isFavorite 
              ? 'bg-red-500 text-white' 
              : 'bg-white text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
        </button>
      </div>
    </div>
  );
}