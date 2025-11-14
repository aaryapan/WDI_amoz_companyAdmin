import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { ProductRatingReviews } from '@/components/products';
import { Product, ProductReview, ProductRatingDistribution } from '@/types/product.types';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_PRODUCT: Product = {
  id: 'product-1',
  name: 'Cleaner',
  category: 'Cleaning',
  subCategory: 'Home Cleaning',
  price: 250,
  currency: 'OMR',
  image: 'https://via.placeholder.com/200',
  dateAdded: '12 July 2025',
  rating: 4.7,
  totalReviews: 2849,
  stock: 2500,
  threshold: 25,
  isReturnable: true,
  isExchangeable: false,
  status: 'active',
  service: {
    serviceName: '-',
    deliveryCost: 0,
    deliveryTime: '-',
    currency: 'OMR',
  },
};

const DEMO_DISTRIBUTION: ProductRatingDistribution = {
  5: 2344,
  4: 245,
  3: 165,
  2: 10,
  1: 5,
};

const DEMO_REVIEWS: ProductReview[] = Array.from({ length: 3 }, (_, i) => ({
  id: `review-${i + 1}`,
  productId: 'product-1',
  rating: 4,
  reviewer: 'Salim Al-Maamari',
  reviewText:
    'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Ut Et Massa Mi. Aliquam In Hendrerit Urna. Pellentesque Sit Amet Sapien Fringilla, Mattis Ligula Consectetur, Ultrices Mauris.',
  date: '14 June 2025',
}));

/**
 * ProductDetails Page
 * Displays detailed product information, ratings, and reviews
 * Follows WDI Coding Standards
 */
export default function ProductDetails() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();

  // In production, fetch product data based on productId
  const product = DEMO_PRODUCT;
  const distribution = DEMO_DISTRIBUTION;
  const reviews = DEMO_REVIEWS;

  const handleEdit = () => {
    navigate(`/products/${productId}/edit`);
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[14px] mb-4">
        <span className="text-gray-600">Booking history details</span>
        <span className="text-gray-400">/</span>
        <button onClick={() => navigate('/customers')} className="text-primary hover:underline">
          Olivia rhye
        </button>
        <span className="text-gray-400">/</span>
        <button onClick={() => navigate('/customers')} className="text-primary hover:underline">
          Manage customers
        </button>
      </div>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Manage Customers</h1>
      </div>

      {/* Product Info */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <h2 className="text-[20px] font-semibold text-gray-900">Product Info</h2>
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary-light transition-colors"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
        </div>

        <div className="grid grid-cols-4 gap-8">
          {/* Product Image */}
          <div className="col-span-1">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto object-contain rounded-lg border border-gray-200"
            />
          </div>

          {/* Product Details */}
          <div className="col-span-3 grid grid-cols-3 gap-6">
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Category</p>
              <p className="text-[16px] font-medium text-gray-900">{product.category}</p>
            </div>
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Sub-Category</p>
              <p className="text-[16px] font-medium text-gray-900">{product.subCategory}</p>
            </div>
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Product Name</p>
              <p className="text-[16px] font-medium text-gray-900">{product.name}</p>
            </div>
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Price</p>
              <p className="text-[16px] font-medium text-gray-900">
                {product.currency} {product.price}
              </p>
            </div>
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Date Added</p>
              <p className="text-[16px] font-medium text-gray-900">{product.dateAdded}</p>
            </div>
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Stock</p>
              <p className="text-[16px] font-medium text-gray-900">{product.stock}</p>
            </div>
            <div className="col-span-3">
              <p className="text-[14px] text-gray-600 mb-1">Threshold</p>
              <p className="text-[16px] font-medium text-gray-900">{product.threshold}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Rating & Reviews */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <ProductRatingReviews
          averageRating={product.rating}
          totalReviews={product.totalReviews}
          distribution={distribution}
          reviews={reviews}
        />
      </div>

      {/* Service */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Service</h3>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-[14px] text-gray-600 mb-1">Service Name</p>
            <p className="text-[16px] font-medium text-gray-900">
              {product.service?.serviceName || '-'}
            </p>
          </div>
          <div>
            <p className="text-[14px] text-gray-600 mb-1">Delivery Cost</p>
            <p className="text-[16px] font-medium text-gray-900">
              {product.service?.deliveryCost
                ? `${product.service.currency} ${product.service.deliveryCost}`
                : '-'}
            </p>
          </div>
          <div>
            <p className="text-[14px] text-gray-600 mb-1">Delivery Time</p>
            <p className="text-[16px] font-medium text-gray-900">
              {product.service?.deliveryTime || '-'}
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

