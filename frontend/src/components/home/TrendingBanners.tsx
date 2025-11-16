'use client';

import React from 'react';
import Image from 'next/image';

const TrendingBanners = () => {
  const banners = [
    { id: 1, src: '/assets/banner1.jpg', alt: 'Offer 1', link: '#' },
    { id: 2, src: '/assets/banner2.jpg', alt: 'Offer 2', link: '#' },
    { id: 3, src: '/assets/banner3.jpg', alt: 'Offer 3', link: '#' },
  ];

  return (
    <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
      {banners.map((banner) => (
        <a key={banner.id} href={banner.link} className="flex-shrink-0 w-80 md:w-96 rounded-xl overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105">
          <Image
            src={banner.src}
            alt={banner.alt}
            width={384} // Equivalent to w-96 for md
            height={160} // Aspect ratio for banners
            className="w-full h-40 object-cover"
          />
        </a>
      ))}
    </div>
  );
};

export default TrendingBanners;
