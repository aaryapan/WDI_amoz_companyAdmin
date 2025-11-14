import React, { useState } from 'react';
import { Modal, Button, Input, Select, Avatar } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';

interface ViewProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'km', label: 'Khmer' },
  { value: 'th', label: 'Thai' },
];

/**
 * ViewProfileModal Component
 * Modal for viewing and editing user profile
 * Follows WDI Coding Standards
 */
export const ViewProfileModal: React.FC<ViewProfileModalProps> = ({
  open,
  onOpenChange,
}) => {
  const { user } = useAuth();
  const { showNotification } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string>('');
  const [userId] = useState(user?.id || '#2345668');
  const [firstName, setFirstName] = useState('Amoz');
  const [lastName, setLastName] = useState('Amoz');
  const [email, setEmail] = useState(user?.email || 'amoz@gmail.com');
  const [gender, setGender] = useState('male');
  const [language, setLanguage] = useState('en');
  const [isLoading, setIsLoading] = useState(false);

  const handleEdit = async () => {
    if (isEditing) {
      // Save changes
      setIsLoading(true);
      try {
        // Demo mode: Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        
        showNotification('success', 'Profile updated successfully!');
        setIsEditing(false);
      } catch (error) {
        showNotification('error', 'Failed to update profile. Please try again.');
      } finally {
        setIsLoading(false);
      }
    } else {
      // Enable editing
      setIsEditing(true);
    }
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} showCloseButton>
      <div className="flex flex-col gap-10 items-center w-full">
        {/* Title */}
        <h2 className="text-title font-semibold text-font-500">
          View profile
        </h2>

        {/* Profile Photo */}
        <div className="flex flex-col gap-3 items-center">
          <Avatar 
            src={profilePhoto} 
            alt="Profile" 
            size="xl" 
            fallback={firstName.charAt(0) + lastName.charAt(0)}
          />
          <p className="text-[24px] font-medium text-font-500">
            Profile photo
          </p>
        </div>

        {/* User ID (Read-only) */}
        <Input
          type="text"
          value={userId}
          disabled
        />

        {/* First Name */}
        <Input
          label="First Name"
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          disabled={!isEditing}
        />

        {/* Last Name */}
        <Input
          label="Last Name"
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          disabled={!isEditing}
        />

        {/* Email */}
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={!isEditing}
        />

        {/* Gender */}
        <Select
          label="Gender"
          placeholder="Select your gender"
          value={gender}
          onChange={setGender}
          options={GENDER_OPTIONS}
          disabled={!isEditing}
        />

        {/* Language */}
        <Select
          label="Change Language"
          placeholder="Select language"
          value={language}
          onChange={setLanguage}
          options={LANGUAGE_OPTIONS}
          disabled={!isEditing}
        />

        {/* Edit/Save Button */}
        <Button 
          type="button" 
          onClick={handleEdit}
          isLoading={isLoading}
          fullWidth
        >
          {isEditing ? 'Save' : 'Edit'}
        </Button>
      </div>
    </Modal>
  );
};

