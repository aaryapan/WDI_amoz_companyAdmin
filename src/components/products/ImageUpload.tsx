import React, { useState, useRef } from 'react';
import { Upload, X, RefreshCw } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

interface ImageUploadProps {
  value: string | File | null;
  onChange: (file: File | string | null) => void;
  showActions?: boolean; // For Edit mode (Replace/Delete)
}

/**
 * ImageUpload Component
 * Drag & drop or click to upload image with preview
 * Follows WDI Coding Standards
 */
export const ImageUpload: React.FC<ImageUploadProps> = ({
  value,
  onChange,
  showActions = false,
}) => {
  const { showNotification } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const getImageUrl = () => {
    if (!value) return null;
    if (typeof value === 'string') return value;
    return URL.createObjectURL(value);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleFileSelect = (file: File) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      showNotification('error', 'Please select a valid image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showNotification('error', 'Image size should be less than 5MB');
      return;
    }

    onChange(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleReplace = () => {
    fileInputRef.current?.click();
  };

  const handleDelete = () => {
    onChange(null);
  };

  const imageUrl = getImageUrl();

  // Edit mode with existing image
  if (showActions && imageUrl) {
    return (
      <div className="flex flex-col gap-4">
        <div className="w-[200px] h-[240px] border-2 border-gray-200 rounded-lg p-4 flex items-center justify-center bg-white">
          <img
            src={imageUrl}
            alt="Product"
            className="max-w-full max-h-full object-contain"
          />
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleReplace}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-[14px] font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Replace
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg text-[14px] font-medium text-accent hover:bg-red-100 transition-colors"
          >
            <X className="w-4 h-4" />
            Delete
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>
    );
  }

  // Add mode or no image
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-medium text-gray-700">Add Product Image</label>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`w-full h-[200px] border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors ${
          isDragging
            ? 'border-primary bg-primary-light'
            : 'border-gray-300 bg-primary-light/30 hover:bg-primary-light'
        }`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Product preview"
            className="max-w-full max-h-full object-contain p-4"
          />
        ) : (
          <>
            <Upload className="w-12 h-12 text-gray-400 mb-3" />
            <p className="text-[14px] text-gray-600">
              Drag file here or <span className="text-primary font-medium">click to browse</span>
            </p>
          </>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
      />
    </div>
  );
};

