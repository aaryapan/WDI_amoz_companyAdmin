import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';
import { Upload } from 'lucide-react';

/**
 * BannerEdit Component
 * Upload/Edit banner image
 * Follows WDI Coding Standards
 */
export default function BannerEdit() {
  const navigate = useNavigate();
  const { type, category, subCategory } = useParams<{ type: string; category: string; subCategory: string }>();
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const displayCategory = category?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || '';
  const displaySubCategory = subCategory?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || '';

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    console.log('Saving banner image');
    // In production: API call to upload
    navigate(`/cms/banners/${type}/${category}/${subCategory}`);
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
        <span className="text-gray-600">Banners</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/services')}
          className="text-primary hover:underline"
        >
          Manage Service
        </button>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex gap-8 border-b border-gray-200">
          <button
            className={`pb-3 text-[16px] font-medium ${
              type === 'service' ? 'text-primary' : 'text-gray-600'
            }`}
          >
            Service
            {type === 'service' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
          <button
            className={`pb-3 text-[16px] font-medium ${
              type === 'product' ? 'text-primary' : 'text-gray-600'
            }`}
          >
            Product
            {type === 'product' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="mb-6">
        <h2 className="text-[24px] font-semibold text-gray-900">
          {displaySubCategory} / {displayCategory}
        </h2>
        <p className="text-[16px] text-gray-600 mt-1">Add Product Image</p>
      </div>

      {/* Upload Area */}
      <div
        className={`relative w-full min-h-[300px] border-2 border-dashed rounded-lg transition-colors ${
          dragActive ? 'border-primary bg-cyan-50' : 'border-cyan-300 bg-cyan-50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          onChange={handleChange}
          accept="image/*"
        />
        
        {selectedImage ? (
          <div className="p-4">
            <img src={selectedImage} alt="Preview" className="w-full h-auto rounded-lg" />
          </div>
        ) : (
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center h-full min-h-[300px] cursor-pointer"
          >
            <Upload className="w-16 h-16 text-gray-400 mb-4" />
            <p className="text-[16px] text-gray-600">
              drag file here or <span className="text-primary underline">click to browse</span>
            </p>
          </label>
        )}
      </div>

      {selectedImage && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
          >
            Save
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}

