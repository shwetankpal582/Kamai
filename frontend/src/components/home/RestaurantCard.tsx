'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IRestaurant } from '../../types';

interface RestaurantCardProps {
  restaurant: IRestaurant;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const { _id, name, address, rating, deliveryTime, discount, isPureVeg, coverImage } = restaurant;

  return (
    <Link href={`/restaurant/${_id}`} prefetch={true}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
        <div className="relative h-40 w-full">
          <Image
            src={coverImage || '/assets/restaurant-placeholder.jpg'}
            alt={name}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
          />
          {discount > 0 && (
            <div className="absolute top-2 left-2 bg-orange text-white text-xs font-bold px-2 py-1 rounded-full">
              {discount}% OFF
            </div>
          )}
          {isPureVeg && (
            <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              PURE VEG
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-bold text-black mb-1">{name}</h3>
          <p className="text-sm text-gray-600 mb-2 truncate">{address}</p>
          <div className="flex items-center justify-between text-sm text-gray-700">
            <div className="flex items-center">
              <svg
                className="w-4 h-4 text-orange mr-1"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"
                ></path>
              </svg>
              <span>{rating.toFixed(1)}</span>
            </div>
            <span>{deliveryTime} mins</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
