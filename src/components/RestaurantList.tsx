import { useState, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpDown } from 'lucide-react';
import { restaurants } from '../data/mockData';
import RestaurantCard from './RestaurantCard';
import ResponsiveNav from './ResponsiveNav';

interface RestaurantListProps {
  cartCount: number;
}

type SortOption = 'relevance' | 'rating' | 'price-low' | 'price-high' | 'popularity';

export default function RestaurantList({ cartCount }: RestaurantListProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const filter = searchParams.get('filter') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const { title, filteredRestaurants } = useMemo(() => {
    let title = 'All Restaurants';
    let filtered = [...restaurants];

    switch (filter) {
      case 'popular':
        title = 'Most Popular';
        filtered = restaurants
          .filter(r => r && typeof r.rating === 'number')
          .map(restaurant => ({
            ...restaurant,
            popularityScore: (restaurant.rating || 0) * 100 + (restaurant.isOpen ? 10 : 0)
          }))
          .sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0));
        break;
      case 'top-rated':
        title = 'Top Rated';
        filtered = restaurants
          .filter(r => r && typeof r.rating === 'number')
          .sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'newly-added':
        title = 'Newly Added';
        // Use the last 10 restaurants as newly added
        filtered = restaurants.slice().reverse().slice(0, 10);
        break;
      case 'all':
      default:
        title = 'All Restaurants';
        break;
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((restaurant) =>
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisines.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply sort filter
    switch (sortBy) {
      case 'rating':
        filtered = filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'price-low':
        filtered = filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'price-high':
        filtered = filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'popularity':
        filtered = filtered.sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0));
        break;
      default:
        break;
    }

    return { title, filteredRestaurants: filtered };
  }, [filter, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 lg:pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="flex items-center gap-3 px-4 py-4 max-w-[1400px] mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-[#F9FAFB] flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#1A1A1A]" />
          </button>
          <div className="flex-1">
            <h1 className="text-[#1A1A1A]">{title}</h1>
            <p className="text-sm text-[#4F4F4F]">
              {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-4">
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 bg-[#F9FAFB] rounded-xl border border-gray-200 focus:outline-none focus:border-[#00A884] transition-colors"
          />
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="p-4 lg:p-6 max-w-[1400px] mx-auto">
        {/* Sort Options */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-[#4F4F4F]">
            {filteredRestaurants.length} result{filteredRestaurants.length !== 1 ? 's' : ''}
          </p>
          <div className="relative">
            <button
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:border-[#00A884] transition-colors"
            >
              <ArrowUpDown className="w-4 h-4 text-[#4F4F4F]" />
              <span className="text-sm text-[#4F4F4F]">
                Sort: {sortBy === 'relevance' ? 'Relevance' : sortBy === 'rating' ? 'Rating' : sortBy === 'price-low' ? 'Price: Low to High' : sortBy === 'price-high' ? 'Price: High to Low' : 'Popularity'}
              </span>
            </button>
            
            {showSortMenu && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowSortMenu(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                  {[
                    { value: 'relevance', label: 'Relevance' },
                    { value: 'rating', label: 'Rating' },
                    { value: 'popularity', label: 'Popularity' },
                    { value: 'price-low', label: 'Price: Low to High' },
                    { value: 'price-high', label: 'Price: High to Low' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value as SortOption);
                        setShowSortMenu(false);
                      }}
                      className={`w-full px-4 py-3 text-left text-sm hover:bg-[#00A884]/5 transition-colors ${
                        sortBy === option.value ? 'bg-[#00A884]/10 text-[#00A884]' : 'text-[#4F4F4F]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <div className="w-20 h-20 bg-[#F9FAFB] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🔍</span>
              </div>
              <p className="text-[#4F4F4F]">No restaurants found</p>
              <p className="text-sm text-[#4F4F4F] mt-2">Try adjusting your search</p>
            </div>
          )}
        </div>
      </div>

      <ResponsiveNav cartCount={cartCount} />
    </div>
  );
}