import { useState } from 'react';
import { Modal } from '@/components/ui';
import { Subadmin, SubadminAccess, SubadminGender } from '@/types/subadmin.types';
import { Select } from '@/components/ui';

interface EditSubadminModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (subadmin: Subadmin) => void;
  subadmin: Subadmin | null;
}

const GENDER_OPTIONS = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
];

const ACCESS_OPTIONS = [
  { value: 'Manage User', label: 'Manage User' },
  { value: 'Full Access', label: 'Full Access' },
  { value: 'Limited Access', label: 'Limited Access' },
  { value: 'View Only', label: 'View Only' },
];

/**
 * EditSubadminModal Component
 * Modal for editing subadmin details
 * Follows WDI Coding Standards
 */
export const EditSubadminModal: React.FC<EditSubadminModalProps> = ({
  open,
  onOpenChange,
  onSave,
  subadmin,
}) => {
  const [formData, setFormData] = useState<Subadmin>(
    subadmin || {
      id: '',
      adminId: '',
      firstName: '',
      lastName: '',
      email: '',
      gender: 'Male',
      access: 'Manage User',
      phoneNumber: '',
      address: '',
    }
  );

  const handleChange = (field: keyof Subadmin, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(formData);
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={subadmin ? 'Edit Sub-admin Details' : 'Add Sub-admin'}
      className="max-w-[600px]"
    >
      <div className="space-y-5">
        {/* First Name & Last Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              First Name
            </label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter first name"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Last Name
            </label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter last name"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter email address"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={formData.phoneNumber || ''}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter phone number"
          />
        </div>

        {/* Gender & Access */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Gender
            </label>
            <Select
              value={formData.gender}
              onChange={(value) => handleChange('gender', value as SubadminGender)}
              options={GENDER_OPTIONS}
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Access Level
            </label>
            <Select
              value={formData.access}
              onChange={(value) => handleChange('access', value as SubadminAccess)}
              options={ACCESS_OPTIONS}
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Address
          </label>
          <textarea
            value={formData.address || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Enter address"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-2">
          <button
            onClick={() => onOpenChange(false)}
            className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </Modal>
  );
};

