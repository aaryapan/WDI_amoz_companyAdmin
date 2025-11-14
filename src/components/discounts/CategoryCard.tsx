import React from 'react';
import { Check } from 'lucide-react';

interface CategoryCardProps {
  id: string;
  name: string;
  image: string;
  selected: boolean;
  onToggle: (id: string) => void;
}

/**
 * CategoryCard Component
 * Selectable card with image and checkbox for category selection
 * Follows WDI Coding Standards
 */
export const CategoryCard: React.FC<CategoryCardProps> = ({
  id,
  name,
  image,
  selected,
  onToggle,
}) => {
  return (
    <div
      onClick={() => onToggle(id)}
      className={`relative group cursor-pointer rounded-lg overflow-hidden transition-all ${
        selected ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-primary-light'
      }`}
    >
      {/* Image Container */}
      <div className="aspect-video w-full overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
      </div>

      {/* Checkbox */}
      <div className="absolute top-3 left-3">
        <div
          className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
            selected
              ? 'bg-primary border-primary'
              : 'bg-white border-gray-300 group-hover:border-primary'
          }`}
        >
          {selected && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
        </div>
      </div>

      {/* Name Label */}
      <div className="p-3 bg-white text-center">
        <p className="text-[14px] font-medium text-gray-900">{name}</p>
      </div>
    </div>
  );
};

