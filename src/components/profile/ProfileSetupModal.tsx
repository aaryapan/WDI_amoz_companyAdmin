import React, { useState, useRef } from 'react';
import { Modal, Button, Input, Select, Avatar } from '@/components/ui';
import { Camera } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';

interface ProfileSetupModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSkip: () => void;
}

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

/**
 * ProfileSetupModal Component
 * Modal for first-time profile setup after login
 * Follows WDI Coding Standards
 */
export const ProfileSetupModal: React.FC<ProfileSetupModalProps> = ({
  open,
  onOpenChange,
  onSkip,
}) => {
  const { user } = useAuth();
  const { showNotification } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profilePhoto, setProfilePhoto] = useState<string>('');
  const [userId, setUserId] = useState(user?.id || '#2345668');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [gender, setGender] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type and size
      if (!file.type.startsWith('image/')) {
        showNotification('error', 'Please select a valid image file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        // 5MB limit
        showNotification('error', 'Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!firstName.trim()) {
      showNotification('error', 'First name is required');
      return;
    }
    if (!lastName.trim()) {
      showNotification('error', 'Last name is required');
      return;
    }
    if (!email.trim()) {
      showNotification('error', 'Email is required');
      return;
    }
    if (!gender) {
      showNotification('error', 'Please select your gender');
      return;
    }

    setIsLoading(true);

    try {
      // Demo mode: Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In production, this would update the user profile via API
      showNotification('success', 'Profile setup completed successfully!');
      onOpenChange(false);
    } catch (error) {
      showNotification('error', 'Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => {
    onSkip();
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} showCloseButton={false}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-10 items-center w-full">
        {/* Title and Skip Link */}
        <div className="flex flex-col gap-5 items-center w-full">
          <h2 className="text-title font-semibold text-font-500">
            Set up your profile
          </h2>
          <button
            type="button"
            onClick={handleSkip}
            className="text-[24px] font-semibold text-primary hover:text-primary-dark transition-colors focus:outline-none focus:underline"
          >
            Skip for now, Go to dashboard
          </button>
        </div>

        {/* Profile Photo Upload */}
        <div className="flex flex-col gap-3 items-center">
          <button
            type="button"
            onClick={handlePhotoClick}
            className="relative group"
          >
            {profilePhoto ? (
              <Avatar src={profilePhoto} alt="Profile" size="xl" />
            ) : (
              <div className="h-[190px] w-[190px] rounded-full bg-primary-light border border-primary-border flex items-center justify-center group-hover:bg-primary-light/80 transition-colors">
                <Camera className="h-[61px] w-[61px] text-primary" />
              </div>
            )}
          </button>
          <p className="text-[24px] font-medium text-font-500">
            Add Profile Photo
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>

        {/* User ID (Read-only) */}
        <Input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          disabled
        />

        {/* First Name */}
        <Input
          label="First Name"
          type="text"
          placeholder="Amoz"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        {/* Last Name */}
        <Input
          label="Last Name"
          type="text"
          placeholder="Amoz"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        {/* Email */}
        <Input
          label="Email"
          type="email"
          placeholder="amoz@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Gender */}
        <Select
          label="Gender"
          placeholder="Select your gender"
          value={gender}
          onChange={setGender}
          options={GENDER_OPTIONS}
        />

        {/* Submit Button */}
        <Button type="submit" isLoading={isLoading} fullWidth>
          Save
        </Button>
      </form>
    </Modal>
  );
};

