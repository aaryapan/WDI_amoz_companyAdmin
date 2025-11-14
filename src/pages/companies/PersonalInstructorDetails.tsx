import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { DisapprovalModal } from '@/components/companies';
import { ROUTES } from '@/Routes/routes';
import { FileText, ExternalLink } from 'lucide-react';
import { InstructorDetails } from '@/types/instructor.types';

// Demo data
const DEMO_INSTRUCTOR: InstructorDetails = {
  id: 'instructor-1',
  name: 'Olivia Rhye',
  gender: 'Male',
  phoneNumber: '+968 656433456',
  emailAddress: 'Olivia@gmail.com',
  avatar: undefined,
  isActive: true,
  languagesKnown: ['Arabic', 'English', 'Hindi'],
  accountNumber: '767565434398',
  documents: [
    {
      id: '1',
      type: 'proof-of-bank',
      name: 'Proof of bank account',
      size: '200 KB',
    },
    {
      id: '2',
      type: 'national-id',
      name: 'Oman National ID',
      size: '200 KB',
    },
    {
      id: '3',
      type: 'training-license',
      name: 'Training License',
      size: '200 KB',
    },
  ],
  vehicleDetails: {
    carImage:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=400&fit=crop',
    carIdDocument: {
      name: 'Car ID',
      size: '200 KB',
    },
    transmissionType: 'Automatic',
  },
  profileSetup: {
    bio: 'Experienced driving instructor with 10+ years of experience.',
    experience: '10+ years',
    certifications: ['Advanced Driving Certificate', 'Defensive Driving Instructor'],
  },
};

type TabType = 'vehicle' | 'personal' | 'profile';

export default function PersonalInstructorDetails() {
  const navigate = useNavigate();
  const { instructorId } = useParams<{ instructorId: string }>();
  const [activeTab, setActiveTab] = useState<TabType>('vehicle');
  const [showDisapprovalModal, setShowDisapprovalModal] = useState(false);

  const handleApprove = () => {
    console.log('Instructor approved');
    // In a real app, call API to approve
  };

  const handleDisapprove = (reason: string) => {
    console.log('Instructor disapproved:', reason);
    // In a real app, call API to disapprove
  };

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <span
          className="hover:text-primary cursor-pointer"
          onClick={() => navigate('/manage-companies')}
        >
          Personal Driving Instructor
        </span>
        <span>/</span>
        <span className="text-gray-900 font-medium">Manage Companies</span>
        <button
          onClick={() => navigate('/manage-service')}
          className="ml-auto text-sm text-primary hover:underline"
        >
          Manage Service
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-8 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('vehicle')}
          className={`pb-3 px-1 text-[15px] font-medium transition-colors relative ${
            activeTab === 'vehicle'
              ? 'text-primary'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Vehicle Details
          {activeTab === 'vehicle' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('personal')}
          className={`pb-3 px-1 text-[15px] font-medium transition-colors relative ${
            activeTab === 'personal'
              ? 'text-primary'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Personal Details
          {activeTab === 'personal' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-3 px-1 text-[15px] font-medium transition-colors relative ${
            activeTab === 'profile'
              ? 'text-primary'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Profile Setup
          {activeTab === 'profile' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
      </div>

      {/* Vehicle Details Tab */}
      {activeTab === 'vehicle' && (
        <div className="space-y-6">
          <h1 className="text-2xl font-semibold text-gray-900">Vehicle Details</h1>

          {/* Car Image */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Car Image</h2>
            <div className="w-full h-[300px] rounded-lg overflow-hidden">
              <img
                src={DEMO_INSTRUCTOR.vehicleDetails.carImage}
                alt="Instructor Vehicle"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Car ID */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Car ID</h2>
            <div className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4 max-w-md">
              <div className="bg-white p-2 rounded-lg">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-[14px] text-gray-900 font-medium">
                  {DEMO_INSTRUCTOR.vehicleDetails.carIdDocument.name}
                </p>
                <p className="text-[12px] text-gray-600">
                  {DEMO_INSTRUCTOR.vehicleDetails.carIdDocument.size}
                </p>
              </div>
              <button className="p-2 hover:bg-white rounded-lg transition-colors">
                <ExternalLink className="w-4 h-4 text-primary" />
              </button>
            </div>
          </div>

          {/* Car Transmission Type */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Car Transmission Type
            </h2>
            <p className="text-[15px] text-gray-900">
              {DEMO_INSTRUCTOR.vehicleDetails.transmissionType}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <button
              onClick={handleApprove}
              className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
            >
              Approve
            </button>
            <button
              onClick={() => setShowDisapprovalModal(true)}
              className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
            >
              Disapprove
            </button>
          </div>
        </div>
      )}

      {/* Personal Details Tab */}
      {activeTab === 'personal' && (
        <div className="space-y-6">
          {/* Profile Header */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-cyan-100 flex items-center justify-center">
                <span className="text-2xl font-semibold text-primary">
                  {getInitials(DEMO_INSTRUCTOR.name)}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  {DEMO_INSTRUCTOR.name}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Gender</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_INSTRUCTOR.gender}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_INSTRUCTOR.phoneNumber}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_INSTRUCTOR.emailAddress}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Language Known</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_INSTRUCTOR.languagesKnown.join(', ')}
                </p>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Account Details
            </h2>
            <div>
              <p className="text-sm text-gray-600 mb-1">Account Number</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_INSTRUCTOR.accountNumber}
              </p>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Proof Of Bank Account</p>
                <div className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4">
                  <div className="bg-white p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] text-gray-900 font-medium">
                      {DEMO_INSTRUCTOR.documents[0].name}
                    </p>
                    <p className="text-[12px] text-gray-600">
                      {DEMO_INSTRUCTOR.documents[0].size}
                    </p>
                  </div>
                  <button className="p-2 hover:bg-white rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </button>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Oman National ID</p>
                <div className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4">
                  <div className="bg-white p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] text-gray-900 font-medium">
                      {DEMO_INSTRUCTOR.documents[1].name}
                    </p>
                    <p className="text-[12px] text-gray-600">
                      {DEMO_INSTRUCTOR.documents[1].size}
                    </p>
                  </div>
                  <button className="p-2 hover:bg-white rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </button>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Training License</p>
                <div className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4">
                  <div className="bg-white p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] text-gray-900 font-medium">
                      {DEMO_INSTRUCTOR.documents[2].name}
                    </p>
                    <p className="text-[12px] text-gray-600">
                      {DEMO_INSTRUCTOR.documents[2].size}
                    </p>
                  </div>
                  <button className="p-2 hover:bg-white rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <button
              onClick={handleApprove}
              className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
            >
              Approve
            </button>
            <button
              onClick={() => setShowDisapprovalModal(true)}
              className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
            >
              Disapprove
            </button>
          </div>
        </div>
      )}

      {/* Profile Setup Tab */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <h1 className="text-2xl font-semibold text-gray-900">Profile Setup</h1>

          {/* Bio */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Bio</h2>
            <p className="text-[15px] text-gray-700">
              {DEMO_INSTRUCTOR.profileSetup?.bio || 'No bio provided'}
            </p>
          </div>

          {/* Experience */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Experience</h2>
            <p className="text-[15px] text-gray-700">
              {DEMO_INSTRUCTOR.profileSetup?.experience || 'Not specified'}
            </p>
          </div>

          {/* Certifications */}
          {DEMO_INSTRUCTOR.profileSetup?.certifications &&
            DEMO_INSTRUCTOR.profileSetup.certifications.length > 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Certifications
                </h2>
                <ul className="space-y-2">
                  {DEMO_INSTRUCTOR.profileSetup.certifications.map((cert, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <span className="text-[15px] text-gray-700">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <button
              onClick={handleApprove}
              className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
            >
              Approve
            </button>
            <button
              onClick={() => setShowDisapprovalModal(true)}
              className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
            >
              Disapprove
            </button>
          </div>
        </div>
      )}

      {/* Disapproval Modal */}
      <DisapprovalModal
        open={showDisapprovalModal}
        onOpenChange={setShowDisapprovalModal}
        onSubmit={handleDisapprove}
      />
    </DashboardLayout>
  );
}

