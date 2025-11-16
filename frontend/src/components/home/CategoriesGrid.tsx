'use client';

import React from 'react';
import Image from 'next/image';

const categories = [
  { id: 1, name: 'Indian', image: '/assets/category-indian.png' },
  { id: 2, name: 'Chinese', image: '/assets/category-chinese.png' },
  { id: 3, name: 'Italian', image: '/assets/category-italian.png' },
  { id: 4, name: 'Desserts', image: '/assets/category-desserts.png' },
  { id: 5, name: 'Beverages', image: '/assets/category-beverages.png' },
  { id: 6, name: 'Fast Food', image: '/assets/category-fastfood.png' },
];

const CategoriesGrid = () => {
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
      {categories.map((category) => (
        <div
          key={category.id}
          className="flex flex-col items-center p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer bg-white"
        >
          <div className="w-16 h-16 md:w-20 md:h-20 relative mb-2 rounded-full overflow-hidden border-2 border-orange-200">
            <Image
              src={category.image}
              alt={category.name}
              layout="fill"
              objectFit="cover"
            />
          </div>
          <p className="text-sm font-medium text-black text-center">{category.name}</p>
        </div>
      ))}
    </div>
  );
};

export default CategoriesGrid;
