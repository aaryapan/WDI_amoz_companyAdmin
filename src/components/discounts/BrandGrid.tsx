import React, { useState } from 'react';
import { Search, Check } from 'lucide-react';
import { BrandOption } from '@/types/discount.types';

interface BrandGridProps {
  brands: BrandOption[];
  onToggle: (id: string) => void;
}

/**
 * BrandGrid Component
 * Searchable grid of brand cards with checkboxes
 * Follows WDI Coding Standards
 */
export const BrandGrid: React.FC<BrandGridProps> = ({ brands, onToggle }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* Search Bar */}
      <div className="relative w-80 mb-6">
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-10 px-4 pr-10 bg-white border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      {/* Brand Grid */}
      <div className="grid grid-cols-5 gap-4">
        {filteredBrands.map((brand) => (
          <div
            key={brand.id}
            onClick={() => onToggle(brand.id)}
            className={`relative group cursor-pointer rounded-lg overflow-hidden transition-all ${
              brand.selected ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-primary-light'
            }`}
          >
            {/* Image Container */}
            <div className="aspect-video w-full overflow-hidden bg-gray-100">
              <img
                src={brand.image}
                alt={brand.name}
                className="w-full h-full object-cover transition-transform group-hover:scale-105"
              />
            </div>

            {/* Checkbox */}
            <div className="absolute top-3 left-3">
              <div
                className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                  brand.selected
                    ? 'bg-primary border-primary'
                    : 'bg-white border-gray-300 group-hover:border-primary'
                }`}
              >
                {brand.selected && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
              </div>
            </div>

            {/* Name Label */}
            <div className="p-3 bg-white text-center">
              <p className="text-[14px] font-medium text-gray-900">{brand.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

