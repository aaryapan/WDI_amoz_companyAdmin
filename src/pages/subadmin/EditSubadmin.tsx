import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Subadmin } from '@/types/subadmin.types';
import { ROUTES } from '@/Routes/routes';
import { Select } from '@/components/ui';

const GENDER_OPTIONS = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
];

interface RolePermission {
  role: string;
  view: boolean;
  completeAccess: boolean;
}

const DEFAULT_ROLES: RolePermission[] = [
  { role: 'Manage User', view: false, completeAccess: false },
  { role: 'Manage Products', view: false, completeAccess: false },
  { role: 'Manage Service', view: false, completeAccess: false },
  { role: 'Manage Bookings', view: false, completeAccess: false },
  { role: 'Manage Sub-Admin', view: false, completeAccess: false },
  { role: 'Manage Companies', view: false, completeAccess: false },
  { role: 'Manage Feedback', view: false, completeAccess: false },
  { role: 'Manage Contact Us', view: false, completeAccess: false },
  { role: 'Manage Masters Module', view: false, completeAccess: false },
  { role: 'Manage Approvals', view: false, completeAccess: false },
];

/**
 * EditSubadmin Component
 * Full page for editing subadmin details with role-based permissions
 * Follows WDI Coding Standards
 */
export default function EditSubadmin() {
  const navigate = useNavigate();
  const { subadminId } = useParams();
  const isEdit = Boolean(subadminId);

  const [formData, setFormData] = useState<Partial<Subadmin>>({
    firstName: 'Atif',
    lastName: 'Husain',
    email: 'atif@gmail.com',
    gender: 'Male',
  });

  const [roles, setRoles] = useState<RolePermission[]>(DEFAULT_ROLES);

  const handleChange = (field: keyof Subadmin, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRoleChange = (index: number, type: 'view' | 'completeAccess') => {
    setRoles((prev) =>
      prev.map((role, i) => {
        if (i === index) {
          if (type === 'completeAccess') {
            // If complete access is checked, also check view
            return { ...role, completeAccess: !role.completeAccess, view: !role.completeAccess ? true : role.view };
          } else {
            // If view is unchecked, also uncheck complete access
            return { ...role, view: !role.view, completeAccess: !role.view ? false : role.completeAccess };
          }
        }
        return role;
      })
    );
  };

  const handleSave = () => {
    console.log('Saving subadmin:', formData, 'with roles:', roles);
    // In production: API call to save
    navigate('/subadmin');
  };

  const handleCancel = () => {
    navigate('/subadmin');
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
        <span className="text-gray-600">{isEdit ? 'Edit' : 'Add'}</span>
        <span className="text-gray-400">/</span>
        <button
          onClick={() => navigate('/subadmin')}
          className="text-primary hover:underline"
        >
          Manage Subadmin
        </button>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/customers')}
          className="text-primary hover:underline"
        >
          Manage customers
        </button>
      </div>

      {/* Page Content */}
      <div className="bg-white rounded-lg p-8">
        {/* Edit Details Section */}
        <h2 className="text-[20px] font-semibold text-gray-900 mb-6">Edit Details</h2>

        <div className="space-y-6 mb-8">
          {/* First Name & Last Name */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-2">
                First Name
              </label>
              <input
                type="text"
                value={formData.firstName || ''}
                onChange={(e) => handleChange('firstName', e.target.value)}
                className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter first name"
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-2">
                Last Name
              </label>
              <input
                type="text"
                value={formData.lastName || ''}
                onChange={(e) => handleChange('lastName', e.target.value)}
                className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter last name"
              />
            </div>
          </div>

          {/* Email & Gender */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter email"
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-2">
                Gender
              </label>
              <Select
                value={formData.gender || 'Male'}
                onChange={(value) => handleChange('gender', value)}
                options={GENDER_OPTIONS}
              />
            </div>
          </div>
        </div>

        {/* Access Section */}
        <h2 className="text-[20px] font-semibold text-gray-900 mb-6">Access</h2>

        <div className="bg-cyan-50 rounded-lg p-6 mb-8">
          <div className="grid grid-cols-3 gap-8 mb-4">
            <div className="text-[14px] font-semibold text-gray-700">Roles</div>
            <div className="text-[14px] font-semibold text-gray-700 text-center">View</div>
            <div className="text-[14px] font-semibold text-gray-700 text-center">Complete Access</div>
          </div>

          <div className="space-y-4">
            {roles.map((role, index) => (
              <div key={role.role} className="grid grid-cols-3 gap-8 items-center">
                <div className="text-[14px] text-gray-900">{role.role}</div>
                <div className="flex justify-center">
                  <input
                    type="checkbox"
                    checked={role.view}
                    onChange={() => handleRoleChange(index, 'view')}
                    className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary cursor-pointer"
                  />
                </div>
                <div className="flex justify-center">
                  <input
                    type="checkbox"
                    checked={role.completeAccess}
                    onChange={() => handleRoleChange(index, 'completeAccess')}
                    className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary cursor-pointer"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4">
          <button
            onClick={handleCancel}
            className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

