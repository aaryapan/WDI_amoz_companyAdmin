import React from 'react';
import { Star } from 'lucide-react';
import { ProductReview, ProductRatingDistribution } from '@/types/product.types';

interface ProductRatingReviewsProps {
  averageRating: number;
  totalReviews: number;
  distribution: ProductRatingDistribution;
  reviews: ProductReview[];
}

/**
 * ProductRatingReviews Component
 * Displays product ratings distribution and review list
 * Follows WDI Coding Standards
 */
export const ProductRatingReviews: React.FC<ProductRatingReviewsProps> = ({
  averageRating,
  totalReviews,
  distribution,
  reviews,
}) => {
  const getPercentage = (count: number) => {
    if (totalReviews === 0) return 0;
    return (count / totalReviews) * 100;
  };

  return (
    <div className="space-y-6">
      <h3 className="text-[18px] font-semibold text-gray-900">Customer Rating/Reviews</h3>

      {/* Rating Summary */}
      <div className="flex items-start gap-8">
        {/* Average Rating */}
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(averageRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : i < averageRating
                    ? 'fill-yellow-200 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-[16px] font-medium text-gray-900">
            ({averageRating} Out Of 5)
          </span>
        </div>

        {/* Rating Distribution */}
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = distribution[star as keyof ProductRatingDistribution];
            const percentage = getPercentage(count);

            return (
              <div key={star} className="flex items-center gap-3">
                <span className="text-[14px] text-gray-600 w-16">{star} Stars</span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-[14px] text-gray-600 w-12 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="border-t border-gray-200 pt-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[14px] font-medium text-gray-900">{review.reviewer}</p>
                <p className="text-[12px] text-gray-500">{review.date}</p>
              </div>
            </div>
            <p className="text-[14px] text-gray-700 leading-relaxed">{review.reviewText}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

