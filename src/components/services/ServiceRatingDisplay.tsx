import React from 'react';
import { Star } from 'lucide-react';
import { ServiceReview } from '@/types/service.types';

interface ServiceRatingDisplayProps {
  rating: number;
  totalReviews: number;
  distribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  reviews: ServiceReview[];
}

/**
 * Service Rating Display Component
 * Shows rating distribution and reviews
 * Follows WDI Coding Standards
 */
export const ServiceRatingDisplay: React.FC<ServiceRatingDisplayProps> = ({
  rating,
  totalReviews,
  distribution,
  reviews,
}) => {
  const renderStars = (count: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < count ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-8">
      {/* Rating Summary */}
      <div className="flex items-start justify-between gap-8">
        <div className="flex-1">
          <h2 className="text-[20px] font-semibold text-gray-900 mb-4">
            Customer Rating/Reviews
          </h2>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">{renderStars(Math.floor(rating))}</div>
            <span className="text-[16px] text-gray-600">
              ({rating} Out Of 5)
            </span>
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = distribution[star as keyof typeof distribution];
            const percentage = (count / totalReviews) * 100;

            return (
              <div key={star} className="flex items-center gap-3">
                <span className="text-[14px] text-gray-600 w-16">
                  {star} Stars
                </span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-[14px] text-gray-600 w-12 text-right">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-1">{renderStars(review.rating)}</div>
            </div>
            <div className="mb-2">
              <span className="text-[16px] font-semibold text-gray-900">
                {review.reviewer}
              </span>
              <span className="text-[14px] text-gray-500 ml-3">{review.date}</span>
            </div>
            <p className="text-[14px] text-gray-700 leading-relaxed">
              {review.reviewText}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

