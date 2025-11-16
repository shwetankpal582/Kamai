'use client';

import React, { useState } from 'react';

const AddressSelector = () => {
  const [selectedAddress, setSelectedAddress] = useState('HSR Layout, Bangalore');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const addresses = [
    'HSR Layout, Bangalore',
    'BTM Layout, Bangalore',
    'Koramangala, Bangalore',
    'Indiranagar, Bangalore',
  ];

  const handleAddressSelect = (address: string) => {
    setSelectedAddress(address);
    setIsDropdownOpen(false);
  };

  return (
    <div className="relative mb-4">
      <button
        className="w-full flex items-center justify-between p-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span className="text-gray-800 font-medium">Deliver to: {selectedAddress}</span>
        <svg
          className={`w-5 h-5 text-gray-700 transform ${isDropdownOpen ? 'rotate-180' : 'rotate-0'}
          transition-transform duration-200`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      {isDropdownOpen && (
        <div className="absolute z-10 w-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200">
          {addresses.map((address) => (
            <button
              key={address}
              className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors duration-150"
              onClick={() => handleAddressSelect(address)}
            >
              {address}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddressSelector;
