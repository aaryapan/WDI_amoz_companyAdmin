import React from 'react';
import { Modal } from '@/components/ui';
import { SupplierProduct } from '@/types/supplier.types';

interface ViewProductsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  products: SupplierProduct[];
  supplierName?: string;
}

/**
 * ViewProductsModal Component
 * Modal displaying list of products from a supplier
 * Follows WDI Coding Standards
 */
export const ViewProductsModal: React.FC<ViewProductsModalProps> = ({
  open,
  onOpenChange,
  products,
  supplierName,
}) => {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      className="max-w-2xl"
      showCloseButton={true}
    >
      <div>
        <h2 className="text-[24px] font-semibold text-gray-900 mb-6">Product List</h2>

        {/* Products List */}
        <div className="space-y-0 divide-y divide-gray-200">
          {products.map((product) => (
            <div key={product.id} className="flex items-center gap-4 py-4">
              {/* Product Image */}
              <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden border border-gray-200 flex-shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Product Name */}
              <div className="flex-1">
                <p className="text-[16px] font-medium text-gray-900">{product.name}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-gray-500 text-[16px]">No products available</p>
          </div>
        )}
      </div>
    </Modal>
  );
};

