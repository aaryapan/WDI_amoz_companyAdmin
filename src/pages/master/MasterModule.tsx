import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Tabs } from '@/components/ui';
import { AddItemModal } from '@/components/master';
import { ROUTES } from '@/Routes/routes';
import { Trash2, Pencil, Upload, Plus } from 'lucide-react';
import { MasterItem, State, Country, ProductLabel } from '@/types/master.types';

// Demo Data
const DEMO_COUNTRY: Country = {
  id: 'country-1',
  name: 'Oman',
  flagUrl: 'https://flagcdn.com/w40/om.png',
};

const DEMO_STATES: State[] = [
  { id: 'state-1', name: 'Muscat' },
  { id: 'state-2', name: 'Dhofar' },
  { id: 'state-3', name: 'Musandam' },
  { id: 'state-4', name: 'Al Buraimi' },
  { id: 'state-5', name: 'Al Dakhiliyah' },
  { id: 'state-6', name: 'Al Wusta' },
];

const DEMO_GENDERS: MasterItem[] = [
  { id: 'gender-1', name: 'Male' },
  { id: 'gender-2', name: 'Female' },
];

const DEMO_TURF_TYPES: MasterItem[] = [
  { id: 'turf-1', name: 'Lorem' },
  { id: 'turf-2', name: 'Ipsum' },
];

const DEMO_CAR_BRANDS: MasterItem[] = [
  { id: 'brand-1', name: 'Turbo' },
  { id: 'brand-2', name: 'Toyota' },
];

const DEMO_TRANSMISSION_TYPES: MasterItem[] = [
  { id: 'trans-1', name: 'Auto' },
  { id: 'trans-2', name: 'Manual' },
];

const DEMO_FUEL_TYPES: MasterItem[] = [
  { id: 'fuel-1', name: 'Petrol' },
  { id: 'fuel-2', name: 'Diesel' },
];

const DEMO_DELIVERY_STATUS: MasterItem[] = [
  { id: 'delivery-1', name: 'Pending' },
  { id: 'delivery-2', name: 'Shipped' },
  { id: 'delivery-3', name: 'Delivered' },
];

const DEMO_PRODUCT_LABELS: ProductLabel[] = [
  { id: 'label-1', name: 'Shipped' },
  { id: 'label-2', name: 'Completed' },
];

export default function MasterModule() {
  const navigate = useNavigate();
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalType, setModalType] = useState('');

  // State management
  const [country] = useState<Country>(DEMO_COUNTRY);
  const [states, setStates] = useState<State[]>(DEMO_STATES);
  const [genders, setGenders] = useState<MasterItem[]>(DEMO_GENDERS);
  const [turfTypes, setTurfTypes] = useState<MasterItem[]>(DEMO_TURF_TYPES);
  const [carBrands, setCarBrands] = useState<MasterItem[]>(DEMO_CAR_BRANDS);
  const [transmissionTypes, setTransmissionTypes] = useState<MasterItem[]>(DEMO_TRANSMISSION_TYPES);
  const [fuelTypes, setFuelTypes] = useState<MasterItem[]>(DEMO_FUEL_TYPES);
  const [deliveryStatus, setDeliveryStatus] = useState<MasterItem[]>(DEMO_DELIVERY_STATUS);
  const [productLabels, setProductLabels] = useState<ProductLabel[]>(DEMO_PRODUCT_LABELS);

  const handleAddItem = (type: string, title: string) => {
    setModalType(type);
    setModalTitle(title);
    setShowAddModal(true);
  };

  const handleSubmitItem = (value: string) => {
    const newId = `${modalType}-${Date.now()}`;
    const newItem = { id: newId, name: value };

    switch (modalType) {
      case 'state':
        setStates((prev) => [...prev, newItem]);
        break;
      case 'gender':
        setGenders((prev) => [...prev, newItem]);
        break;
      case 'turf-type':
        setTurfTypes((prev) => [...prev, newItem]);
        break;
      case 'car-brand':
        setCarBrands((prev) => [...prev, newItem]);
        break;
      case 'transmission':
        setTransmissionTypes((prev) => [...prev, newItem]);
        break;
      case 'fuel-type':
        setFuelTypes((prev) => [...prev, newItem]);
        break;
      case 'delivery-status':
        setDeliveryStatus((prev) => [...prev, newItem]);
        break;
      case 'label':
        setProductLabels((prev) => [...prev, newItem]);
        break;
    }
  };

  const handleDeleteItem = (id: string, type: string) => {
    switch (type) {
      case 'state':
        setStates((prev) => prev.filter((item) => item.id !== id));
        break;
      case 'gender':
        setGenders((prev) => prev.filter((item) => item.id !== id));
        break;
      case 'turf-type':
        setTurfTypes((prev) => prev.filter((item) => item.id !== id));
        break;
      case 'car-brand':
        setCarBrands((prev) => prev.filter((item) => item.id !== id));
        break;
      case 'transmission':
        setTransmissionTypes((prev) => prev.filter((item) => item.id !== id));
        break;
      case 'fuel-type':
        setFuelTypes((prev) => prev.filter((item) => item.id !== id));
        break;
      case 'delivery-status':
        setDeliveryStatus((prev) => prev.filter((item) => item.id !== id));
        break;
      case 'label':
        setProductLabels((prev) => prev.filter((item) => item.id !== id));
        break;
    }
  };

  const renderItemGrid = (
    items: MasterItem[],
    type: string,
    addButtonText: string,
    addModalTitle: string
  ) => (
    <>
      <div className="grid grid-cols-2 gap-6 mb-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between px-6 py-4 bg-cyan-50 rounded-lg min-h-[60px]"
          >
            <span className="text-gray-900 font-normal text-[16px]">{item.name}</span>
            <button
              onClick={() => handleDeleteItem(item.id, type)}
              className="p-1.5 hover:bg-white rounded-lg transition-colors"
              title="Delete"
            >
              <Trash2 className="w-5 h-5 text-red-600" />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={() => handleAddItem(type, addModalTitle)}
        className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg text-[15px] font-medium hover:bg-primary-dark transition-colors"
      >
        <Plus className="w-5 h-5" />
        {addButtonText}
      </button>
    </>
  );

  const tabs = [
      {
        id: 'location',
        label: 'Location',
        content: (
          <div>
            {/* Country Section */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-[15px] font-medium text-gray-700">Country</h3>
                <button
                  onClick={() => {}}
                  className="flex items-center gap-2 px-5 py-2 border border-primary text-primary rounded-lg text-[14px] font-medium hover:bg-primary-light transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Country
                </button>
              </div>
              <div className="flex items-center justify-between px-6 py-4 bg-cyan-50 rounded-lg w-full max-w-2xl min-h-[60px]">
                <div className="flex items-center gap-4">
                  <img
                    src={country.flagUrl}
                    alt={country.name}
                    className="w-10 h-7 object-cover rounded"
                  />
                  <span className="text-gray-900 font-normal text-[16px]">{country.name}</span>
                </div>
                <button
                  onClick={() => {}}
                  className="p-1.5 hover:bg-white rounded-lg transition-colors"
                  title="Edit"
                >
                  <Pencil className="w-5 h-5 text-primary" />
                </button>
              </div>
            </div>

            {/* States Section */}
            <div>
              <h3 className="text-[15px] font-medium text-gray-700 mb-5">States</h3>
              {renderItemGrid(states, 'state', 'Add More States', 'Add new state')}
            </div>
          </div>
        ),
      },
      {
        id: 'gender',
        label: 'Gender',
        content: (
          <div>
            <h3 className="text-[15px] font-medium text-gray-700 mb-5">Gender</h3>
            {renderItemGrid(genders, 'gender', 'Add More Gender', 'Add new gender')}
          </div>
        ),
      },
      {
        id: 'turf-type',
        label: 'Turf Type',
        content: (
          <div>
            <h3 className="text-[15px] font-medium text-gray-700 mb-5">Turf Type</h3>
            {renderItemGrid(turfTypes, 'turf-type', 'Add More Turf Type', 'Add new turf type')}
          </div>
        ),
      },
      {
        id: 'car-brand',
        label: 'Car Brand',
        content: (
          <div>
            <h3 className="text-[15px] font-medium text-gray-700 mb-5">Car Brands</h3>
            {renderItemGrid(carBrands, 'car-brand', 'Add More Car Brands', 'Add new car brand')}
          </div>
        ),
      },
      {
        id: 'transmission-type',
        label: 'Transmission Type',
        content: (
          <div>
            <h3 className="text-[15px] font-medium text-gray-700 mb-5">Transmission Type</h3>
            {renderItemGrid(
              transmissionTypes,
              'transmission',
              'Add More Turf Type',
              'Add new transmission type'
            )}
          </div>
        ),
      },
      {
        id: 'fuel-type',
        label: 'Fuel Type',
        content: (
          <div>
            <h3 className="text-[15px] font-medium text-gray-700 mb-5">Fuel Type</h3>
            {renderItemGrid(fuelTypes, 'fuel-type', 'Add More Fuel Type', 'Add new fuel type')}
          </div>
        ),
      },
      {
        id: 'delivery-status',
        label: 'Delivery Status',
        content: (
          <div>
            <h3 className="text-[15px] font-medium text-gray-700 mb-5">Delivery Status</h3>
            {renderItemGrid(
              deliveryStatus,
              'delivery-status',
              'Add More Delivery Status',
              'Add new delivery status'
            )}
          </div>
        ),
      },
      {
        id: 'product-labels',
        label: 'Product Labels',
        content: (
          <div>
            {/* Image Upload Section */}
            <div className="mb-10">
              <h3 className="text-[15px] font-medium text-gray-700 mb-5">Add image</h3>
              <div className="border-2 border-dashed border-primary rounded-lg p-16 bg-cyan-50 text-center">
                <div className="flex flex-col items-center justify-center">
                  <Upload className="w-10 h-10 text-gray-400 mb-4" />
                  <p className="text-[15px] text-gray-600">
                    drag file here or{' '}
                    <button className="text-primary hover:underline font-medium">click to browse</button>
                  </p>
                </div>
              </div>
            </div>

            {/* Labels Section */}
            <div>
              <h3 className="text-[15px] font-medium text-gray-700 mb-5">Labels</h3>
              <div className="grid grid-cols-2 gap-6 mb-4">
                {productLabels.map((label) => (
                  <div
                    key={label.id}
                    className="flex items-center justify-between px-6 py-4 bg-cyan-50 rounded-lg min-h-[60px]"
                  >
                    <span className="text-gray-900 font-normal text-[16px]">{label.name}</span>
                    <button
                      onClick={() => handleDeleteItem(label.id, 'label')}
                      className="p-1.5 hover:bg-white rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleAddItem('label', 'Add new label')}
                className="flex items-center gap-2 text-primary text-[15px] font-medium hover:underline mb-6"
              >
                <Plus className="w-5 h-5" />
                Add Labels
              </button>
              <button
                onClick={() => {}}
                className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg text-[15px] font-medium hover:bg-primary-dark transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add More Products
              </button>
            </div>
          </div>
        ),
      },
    ];

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Master Module</h1>
        <a href="/manage-service" className="text-primary text-sm hover:underline">
          / Manage Service
        </a>
      </div>

      <Tabs tabs={tabs} defaultTab="location" />

      {/* Add Item Modal */}
      <AddItemModal
        open={showAddModal}
        onOpenChange={setShowAddModal}
        onSubmit={handleSubmitItem}
        title={modalTitle}
      />
    </DashboardLayout>
  );
}

