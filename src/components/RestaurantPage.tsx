import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, ShoppingBag, Info } from 'lucide-react';
import { restaurants, menuItems } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import DishCard from './DishCard';
import AddOnModal from './AddOnModal';
import { Button } from './ui/button';

interface RestaurantPageProps {
  onAddToCart: (item: any) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function RestaurantPage({ onAddToCart, cartCount, onOpenCart }: RestaurantPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedDish, setSelectedDish] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const restaurant = restaurants.find(r => r.id === Number(id));
  const dishes = menuItems[Number(id) as keyof typeof menuItems] || [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[#4F4F4F]">Restaurant not found</p>
      </div>
    );
  }

  const categories = ['All', ...Array.from(new Set(dishes.map(d => d.category)))];
  const filteredDishes = selectedCategory === 'All' 
    ? dishes 
    : dishes.filter(d => d.category === selectedCategory);

  const handleAddClick = (dish: any) => {
    if (dish.variants.length > 0 || dish.addons.length > 0) {
      setSelectedDish(dish);
    } else {
      onAddToCart({
        ...dish,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        quantity: 1,
        selectedVariant: null,
        selectedAddons: []
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 lg:pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="flex items-center justify-between px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-50 rounded-full"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <button
            onClick={onOpenCart}
            className="relative p-2"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#00A884] text-white rounded-full flex items-center justify-center text-xs">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Restaurant Banner */}
      <div className="relative">
        <ImageWithFallback
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-56 object-cover"
        />
      </div>

      {/* Restaurant Info */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h1 className="text-[#1A1A1A] mb-2">{restaurant.name}</h1>
            <p className="text-sm text-[#4F4F4F] mb-2">
              {restaurant.cuisines.join(', ')}
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-[#FF8C42] text-[#FF8C42]" />
                <span className="text-sm text-[#1A1A1A]">{restaurant.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-[#4F4F4F]" />
                <span className="text-sm text-[#4F4F4F]">{restaurant.deliveryTime}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#F9FAFB] rounded-xl p-3 flex items-start gap-2">
          <Info className="w-4 h-4 text-[#4F4F4F] mt-0.5" />
          <div className="text-xs text-[#4F4F4F]">
            <p>GST charges apply • Delivery fee: $2.99</p>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-white sticky top-[72px] z-30 px-4 py-3 shadow-sm">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm transition-all ${
                selectedCategory === category
                  ? 'bg-[#00A884] text-white'
                  : 'bg-[#F9FAFB] text-[#4F4F4F]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-4">
        <h2 className="text-[#1A1A1A] mb-4">
          {selectedCategory === 'All' ? 'Menu' : selectedCategory}
        </h2>
        <div className="space-y-4">
          {filteredDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              restaurantId={restaurant.id}
              restaurantName={restaurant.name}
              onAddClick={() => handleAddClick(dish)}
            />
          ))}
        </div>
      </div>

      {/* Add-On Modal */}
      {selectedDish && (
        <AddOnModal
          dish={selectedDish}
          restaurantId={restaurant.id}
          restaurantName={restaurant.name}
          onClose={() => setSelectedDish(null)}
          onAddToCart={(item) => {
            onAddToCart(item);
            setSelectedDish(null);
          }}
        />
      )}
    </div>
  );
}