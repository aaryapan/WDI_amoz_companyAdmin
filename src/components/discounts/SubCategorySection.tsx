import React from 'react';

interface SubCategory {
  id: string;
  name: string;
  icon: string;
  selected: boolean;
}

interface SubCategorySectionProps {
  categoryName: string;
  subCategories: SubCategory[];
  onToggle: (id: string) => void;
}

/**
 * SubCategorySection Component
 * Displays sub-categories with checkboxes for a given category
 * Follows WDI Coding Standards
 */
export const SubCategorySection: React.FC<SubCategorySectionProps> = ({
  categoryName,
  subCategories,
  onToggle,
}) => {
  return (
    <div className="mb-8">
      <h3 className="text-[18px] font-semibold text-gray-900 mb-4">{categoryName}</h3>
      <div className="grid grid-cols-5 gap-4">
        {subCategories.map((subCat) => (
          <div
            key={subCat.id}
            onClick={() => onToggle(subCat.id)}
            className="flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-gray-200 hover:border-primary cursor-pointer transition-colors group"
          >
            {/* Checkbox */}
            <div
              className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                subCat.selected
                  ? 'bg-primary border-primary'
                  : 'bg-white border-gray-300 group-hover:border-primary'
              }`}
            >
              {subCat.selected && (
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M5 13l4 4L19 7"></path>
                </svg>
              )}
            </div>

            {/* Icon */}
            <div className="w-12 h-12 bg-primary-light rounded flex items-center justify-center">
              <span className="text-[24px]">{subCat.icon}</span>
            </div>

            {/* Name */}
            <p className="text-[13px] font-medium text-gray-700 text-center">{subCat.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

