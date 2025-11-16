import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories, restaurants } from '../data/mockData';
import RestaurantCard from './RestaurantCard';
import RestaurantCardSkeleton from './RestaurantCardSkeleton';
import TopNavbar from './TopNavbar';
import ResponsiveNav from './ResponsiveNav';
import { TrendingUp, Star, ChevronRight, ChevronLeft, Sparkles, ShoppingCart } from 'lucide-react';

interface HomeProps {
  cartCount: number;
  onLogout: () => void;
  onOpenCart: () => void;
}

export default function Home({ cartCount, onLogout, onOpenCart }: HomeProps) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Refs for carousel scrolling
  const popularScrollRef = useRef<HTMLDivElement>(null);
  const topRatedScrollRef = useRef<HTMLDivElement>(null);
  const newlyAddedScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesCategory = selectedCategory === 'All' || restaurant.category === selectedCategory;
      const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisines.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Get top rated restaurants
  const topRatedRestaurants = useMemo(() => {
    return restaurants
      .filter(r => r && typeof r.rating === 'number')
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 10);
  }, []);
  
  // Get popular restaurants based on rating and open status
  const popularRestaurants = useMemo(() => {
    return restaurants
      .filter(r => r && typeof r.rating === 'number')
      .map(restaurant => ({
        ...restaurant,
        popularityScore: (restaurant.rating || 0) * 100 + (restaurant.isOpen ? 10 : 0)
      }))
      .sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0))
      .slice(0, 10);
  }, []);

  // Get newly added restaurants (last 10)
  const newlyAddedRestaurants = useMemo(() => {
    return restaurants.slice().reverse().slice(0, 10);
  }, []);

  // Scroll handlers with infinite loop
  const scrollCarousel = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 280; // Card width + gap
      const container = ref.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      
      if (direction === 'right') {
        // If at the end, loop back to start
        if (container.scrollLeft >= maxScroll - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollTo({
            left: container.scrollLeft + scrollAmount,
            behavior: 'smooth'
          });
        }
      } else {
        // If at the start, loop to end
        if (container.scrollLeft <= 10) {
          container.scrollTo({ left: maxScroll, behavior: 'smooth' });
        } else {
          container.scrollTo({
            left: container.scrollLeft - scrollAmount,
            behavior: 'smooth'
          });
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 lg:pb-20">
      <TopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="max-w-[1400px] mx-auto">
        {/* Category Chips */}
        <div className="bg-white border-b border-gray-100 px-4 py-3 sticky top-[73px] z-30">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all shadow-sm ${
                  selectedCategory === category.name
                    ? 'bg-[#00A884] text-white'
                    : 'bg-white text-[#4F4F4F] border border-gray-200'
                }`}
              >
                <span>{category.icon}</span>
                <span className="text-sm">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Most Popular Section - Only show when All is selected */}
        {!isLoading && selectedCategory === 'All' && !searchQuery && (
          <div className="p-4 lg:p-6 pb-0">
            {/* Most Popular */}
            <div className="bg-gradient-to-r from-[#FF8C42]/10 to-[#FF8C42]/5 rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#FF8C42] rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-[#1A1A1A]">Most Popular</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => scrollCarousel(popularScrollRef, 'left')}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#FF8C42]" />
                  </button>
                  <button 
                    onClick={() => scrollCarousel(popularScrollRef, 'right')}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-4 h-4 text-[#FF8C42]" />
                  </button>
                  <button 
                    onClick={() => navigate('/restaurants?filter=popular')}
                    className="text-sm text-[#FF8C42] items-center gap-1 hover:gap-2 transition-all ml-1 sm:ml-2 hidden sm:flex"
                  >
                    See All <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => navigate('/restaurants?filter=popular')}
                    className="w-7 h-7 rounded-full bg-[#FF8C42] flex items-center justify-center hover:bg-[#FF8C42]/90 transition-colors sm:hidden ml-1"
                    aria-label="See All"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
              <div 
                ref={popularScrollRef}
                className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
              >
                {popularRestaurants.map((restaurant) => (
                  <div key={restaurant.id} className="flex-shrink-0 w-64">
                    <RestaurantCard restaurant={restaurant} compact />
                  </div>
                ))}
              </div>
            </div>

            {/* Top Rated Section */}
            <div className="bg-gradient-to-r from-[#00A884]/10 to-[#00A884]/5 rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#00A884] rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-white fill-white" />
                  </div>
                  <h2 className="text-[#1A1A1A]">Top Rated</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => scrollCarousel(topRatedScrollRef, 'left')}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#00A884]" />
                  </button>
                  <button 
                    onClick={() => scrollCarousel(topRatedScrollRef, 'right')}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-4 h-4 text-[#00A884]" />
                  </button>
                  <button 
                    onClick={() => navigate('/restaurants?filter=top-rated')}
                    className="text-sm text-[#00A884] items-center gap-1 hover:gap-2 transition-all ml-1 sm:ml-2 hidden sm:flex"
                  >
                    See All <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => navigate('/restaurants?filter=top-rated')}
                    className="w-7 h-7 rounded-full bg-[#00A884] flex items-center justify-center hover:bg-[#00A884]/90 transition-colors sm:hidden ml-1"
                    aria-label="See All"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
              <div 
                ref={topRatedScrollRef}
                className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
              >
                {topRatedRestaurants.map((restaurant) => (
                  <div key={restaurant.id} className="flex-shrink-0 w-64">
                    <RestaurantCard restaurant={restaurant} compact />
                  </div>
                ))}
              </div>
            </div>

            {/* Newly Added Section */}
            <div className="bg-gradient-to-r from-[#7C3AED]/10 to-[#7C3AED]/5 rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#7C3AED] rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-[#1A1A1A]">Newly Added</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => scrollCarousel(newlyAddedScrollRef, 'left')}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#7C3AED]" />
                  </button>
                  <button 
                    onClick={() => scrollCarousel(newlyAddedScrollRef, 'right')}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-4 h-4 text-[#7C3AED]" />
                  </button>
                  <button 
                    onClick={() => navigate('/restaurants?filter=newly-added')}
                    className="text-sm text-[#7C3AED] items-center gap-1 hover:gap-2 transition-all ml-1 sm:ml-2 hidden sm:flex"
                  >
                    See All <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => navigate('/restaurants?filter=newly-added')}
                    className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center hover:bg-[#7C3AED]/90 transition-colors sm:hidden ml-1"
                    aria-label="See All"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
              <div 
                ref={newlyAddedScrollRef}
                className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
              >
                {newlyAddedRestaurants.map((restaurant) => (
                  <div key={restaurant.id} className="flex-shrink-0 w-64">
                    <RestaurantCard restaurant={restaurant} compact />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Restaurants Grid */}
        <div className="p-4 lg:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#1A1A1A]">
              {selectedCategory === 'All' ? 'All Restaurants' : selectedCategory}
            </h2>
            <div className="flex items-center gap-3">
              <p className="text-sm text-[#4F4F4F]">
                {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
              </p>
              {selectedCategory === 'All' && !searchQuery && (
                <button 
                  onClick={() => navigate('/restaurants?filter=all')}
                  className="text-sm text-[#00A884] flex items-center gap-1 hover:gap-2 transition-all"
                >
                  See All <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <RestaurantCardSkeleton key={i} />
              ))
            ) : filteredRestaurants.length > 0 ? (
              filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <div className="w-20 h-20 bg-[#F9FAFB] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🔍</span>
                </div>
                <p className="text-[#4F4F4F]">No restaurants found</p>
                <p className="text-sm text-[#4F4F4F] mt-2">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <button
          onClick={onOpenCart}
          className="fixed bottom-24 right-4 lg:bottom-6 lg:right-6 w-14 h-14 bg-[#00A884] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#00A884]/90 transition-all hover:scale-110 z-40"
          aria-label="View Cart"
        >
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-[#FF8C42] rounded-full flex items-center justify-center text-xs">
            {cartCount}
          </span>
        </button>
      )}

      <ResponsiveNav cartCount={cartCount} />
    </div>
  );
}