'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getRestaurants } from '../../services/restaurantService';
import RestaurantCard from './RestaurantCard';
import RestaurantCardSkeleton from '../shared/RestaurantCardSkeleton';

const RestaurantListing = () => {
  const { data: restaurants, isLoading, isError } = useQuery({
    queryKey: ['restaurants'],
    queryFn: getRestaurants,
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <RestaurantCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return <div className="text-red-500 text-center">Failed to load restaurants.</div>;
  }

  if (!restaurants || restaurants.length === 0) {
    return <div className="text-gray-600 text-center">No restaurants found.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant._id} restaurant={restaurant} />
      ))}
    </div>
  );
};

export default RestaurantListing;
