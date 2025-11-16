import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, Plus, Minus, ChevronLeft } from 'lucide-react';
import ResponsiveNav from './ResponsiveNav';
import { restaurants } from '../data/mockData';

interface FavoriteItem {
  id: number;
  restaurantId: number;
  restaurantName: string;
  name: string;
  price: number;
  image: string;
  isVeg: boolean;
  description?: string;
}

interface FavoritesProps {
  cartCount: number;
  onAddToCart: (item: any) => void;
}

export default function Favorites({ cartCount, onAddToCart }: FavoritesProps) {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const removeFavorite = (itemId: number) => {
    const updatedFavorites = favorites.filter(item => item.id !== itemId);
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  const updateQuantity = (itemId: number, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(1, (prev[itemId] || 1) + delta)
    }));
  };

  const addToCart = (item: FavoriteItem) => {
    const quantity = quantities[item.id] || 1;
    onAddToCart({
      ...item,
      quantity,
      selectedAddons: []
    });
    // Reset quantity after adding to cart
    setQuantities(prev => ({ ...prev, [item.id]: 1 }));
  };

  const addAllToCart = () => {
    favorites.forEach(item => {
      const quantity = quantities[item.id] || 1;
      onAddToCart({
        ...item,
        quantity,
        selectedAddons: []
      });
    });
    // Reset all quantities
    setQuantities({});
  };

  // Group favorites by restaurant
  const favoritesByRestaurant = favorites.reduce((acc, item) => {
    if (!acc[item.restaurantId]) {
      acc[item.restaurantId] = {
        restaurantName: item.restaurantName,
        items: []
      };
    }
    acc[item.restaurantId].items.push(item);
    return acc;
  }, {} as { [key: number]: { restaurantName: string; items: FavoriteItem[] } });

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 lg:pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-4 max-w-[1400px] mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-[#FF8C42] to-[#FF6B35] rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h1 className="text-[#1A1A1A]">My Favorites</h1>
              <p className="text-sm text-[#4F4F4F]">{favorites.length} saved items</p>
            </div>
          </div>
          {favorites.length > 0 && (
            <button
              onClick={addAllToCart}
              className="px-4 py-2 bg-[#00A884] text-white rounded-xl hover:bg-[#00A884]/90 transition-colors flex items-center gap-2 text-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              Add All
            </button>
          )}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto p-4 lg:p-6">
        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-[#FF8C42]/20 to-[#FF6B35]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-12 h-12 text-[#FF8C42]" />
            </div>
            <h2 className="text-[#1A1A1A] mb-2">No Favorites Yet</h2>
            <p className="text-[#4F4F4F] mb-6">
              Save your favorite dishes for quick ordering
            </p>
            <button
              onClick={() => navigate('/home')}
              className="px-6 py-3 bg-[#00A884] text-white rounded-xl hover:bg-[#00A884]/90 transition-colors"
            >
              Explore Restaurants
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(favoritesByRestaurant).map(([restaurantId, { restaurantName, items }]) => (
              <div key={restaurantId} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                {/* Restaurant Header */}
                <div className="px-4 py-3 bg-gradient-to-r from-[#00A884]/5 to-[#00A884]/0 border-b border-gray-100">
                  <h3 className="text-[#1A1A1A]">{restaurantName}</h3>
                  <p className="text-sm text-[#4F4F4F]">{items.length} item{items.length !== 1 ? 's' : ''}</p>
                </div>

                {/* Items */}
                <div className="divide-y divide-gray-100">
                  {items.map((item) => {
                    const quantity = quantities[item.id] || 1;
                    return (
                      <div key={item.id} className="p-4 flex gap-4">
                        {/* Item Image */}
                        <div className="relative flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-24 h-24 rounded-xl object-cover"
                          />
                          <div className="absolute -top-2 -left-2 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md border border-gray-200">
                            <div className={`w-3 h-3 rounded-full ${
                              item.isVeg ? 'border-2 border-green-600' : 'border-2 border-red-600'
                            }`}>
                              <div className={`w-1.5 h-1.5 rounded-full mx-auto mt-[1px] ${
                                item.isVeg ? 'bg-green-600' : 'bg-red-600'
                              }`} />
                            </div>
                          </div>
                        </div>

                        {/* Item Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[#1A1A1A] mb-1">{item.name}</h4>
                          {item.description && (
                            <p className="text-sm text-[#4F4F4F] line-clamp-2 mb-2">
                              {item.description}
                            </p>
                          )}
                          <p className="text-[#00A884]">₹{item.price}</p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col items-end justify-between gap-2">
                          <button
                            onClick={() => removeFavorite(item.id)}
                            className="w-8 h-8 rounded-full bg-[#F9FAFB] flex items-center justify-center hover:bg-red-50 transition-colors group"
                          >
                            <Trash2 className="w-4 h-4 text-[#4F4F4F] group-hover:text-red-500 transition-colors" />
                          </button>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-7 h-7 rounded-full bg-[#F9FAFB] flex items-center justify-center hover:bg-gray-200 transition-colors"
                            >
                              <Minus className="w-3 h-3 text-[#4F4F4F]" />
                            </button>
                            <span className="text-sm text-[#1A1A1A] w-6 text-center">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-7 h-7 rounded-full bg-[#F9FAFB] flex items-center justify-center hover:bg-gray-200 transition-colors"
                            >
                              <Plus className="w-3 h-3 text-[#4F4F4F]" />
                            </button>
                          </div>

                          <button
                            onClick={() => addToCart(item)}
                            className="px-4 py-2 bg-[#00A884] text-white rounded-xl hover:bg-[#00A884]/90 transition-colors flex items-center gap-2 text-sm"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            Add
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ResponsiveNav cartCount={cartCount} />
    </div>
  );
}