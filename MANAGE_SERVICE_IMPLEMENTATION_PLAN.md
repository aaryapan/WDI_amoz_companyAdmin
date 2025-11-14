# Manage Service Module - Implementation Plan

## Overview
The Manage Service module handles multiple service types (Cleaning, Electrical, Plumbing, etc.) with a reusable pattern for each service category.

## 🎯 Implementation Pattern

### Architecture
Each service type follows the same 4-page pattern:
1. **Service Selection** (Main) - Card grid of all services
2. **Service List** - Table of services for selected type
3. **Service Details** - View service with ratings/reviews
4. **Edit/Add Service** - Form to modify or create service

### Service Types
- ✅ Cleaning
- ✅ Electrical  
- Plumbing
- Rent a Vehicle
- Turf Booking
- Personal Driving Instructor
- Gas Cylinder Booking

## 📁 File Structure

```
src/
├── types/
│   └── service.types.ts                    # Service interfaces
│
├── components/
│   └── services/
│       ├── ServiceCard.tsx                 # Reusable service card
│       ├── ServiceRatingReviews.tsx        # Rating component (reuse from products)
│       └── index.ts
│
└── pages/
    └── services/
        ├── ManageService.tsx               # Main selection (CREATED)
        ├── ServiceList.tsx                 # Generic list (reusable)
        ├── ServiceDetails.tsx              # Generic details (reusable)
        ├── EditService.tsx                 # Generic edit (reusable)
        └── AddService.tsx                  # Generic add (reusable)
```

## 🎨 Screen Designs

### 1. Service Selection (Main)
**Route**: `/services`

**Features**:
- 3-column grid of service cards
- Cards with:
  - Large icon (48px)
  - Service name
  - Primary border (2px)
  - Hover shadow effect
  - Click navigates to service type

**Services**:
```
Row 1: Cleaning | Electrical | Plumbing
Row 2: Rent a Vehicle | Turf Booking | Personal Driving Instructor
Row 3: Gas Cylinder Booking
```

### 2. Service List (per type)
**Route**: `/services/{type}`  
**Example**: `/services/cleaning`, `/services/electrical`

**Features**:
- Breadcrumb: `{ServiceType} / Manage Service`
- Search bar (top left)
- Add Service button (top right, primary)
- Table columns:
  - SR No.
  - Service Category
  - Service Details
  - Price
  - Image (thumbnail)
  - Rating (star + number)
  - Action (View, Edit, Toggle)
- Pagination at bottom

### 3. Service Details
**Route**: `/services/{type}/{serviceId}`

**Features**:
- Service name as header
- Edit button (top right, bordered)
- Large hero image
- Info grid (4 columns):
  - Category
  - Created Date
  - Last Updated
  - Price
- Service Details section
- Rating Distribution (progress bars)
- Review List with:
  - Stars
  - Reviewer name
  - Date
  - Review text

### 4. Edit/Add Service
**Route**: `/services/{type}/{serviceId}/edit` or `/services/{type}/add`

**Features**:
- Breadcrumb navigation
- Image section with:
  - Current image display
  - Replace button
  - Delete button (red)
- Form fields (2 columns):
  - Service Category (dropdown)
  - Service Details (input)
  - Price (input with OMR)
  - Description (textarea, full width)
- Actions:
  - Cancel (gray)
  - Save (primary)

## 💻 Implementation Approach

### Reusable Components

#### ServiceList Component
```typescript
interface ServiceListProps {
  serviceType: ServiceType;
  services: Service[];
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onToggle: (id: string) => void;
  onAdd: () => void;
}
```

**Usage**:
```tsx
// Cleaning services
<ServiceList 
  serviceType="cleaning"
  services={cleaningServices}
  ...
/>

// Electrical services
<ServiceList 
  serviceType="electrical"
  services={electricalServices}
  ...
/>
```

#### ServiceDetails Component
```typescript
interface ServiceDetailsProps {
  serviceType: ServiceType;
  service: Service;
  onEdit: () => void;
}
```

#### EditService Component  
```typescript
interface EditServiceProps {
  serviceType: ServiceType;
  serviceId?: string; // undefined for add
  onSave: (data: ServiceFormData) => void;
  onCancel: () => void;
}
```

### Demo Data Structure

```typescript
const CLEANING_SERVICES: Service[] = [
  {
    id: 'clean-1',
    serviceType: 'cleaning',
    serviceCategory: 'Home Cleaning',
    serviceDetails: 'Residential cleaning',
    price: 250,
    currency: 'OMR',
    image: '...',
    rating: 4.5,
    totalReviews: 2849,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Lorem ipsum...',
    status: 'active',
  },
  // ... more services
];

const ELECTRICAL_SERVICES: Service[] = [
  {
    id: 'elec-1',
    serviceType: 'electrical',
    serviceCategory: 'Fan Installation/Repair',
    serviceDetails: 'New wiring, rewiring',
    price: 250,
    currency: 'OMR',
    image: '...',
    rating: 4.5,
    totalReviews: 1234,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Lorem ipsum...',
    status: 'active',
  },
  // ... more services
];
```

## 🔄 Routing Strategy

### Dynamic Routes
```typescript
// Main service selection
/services

// Service list by type  
/services/:serviceType

// Service details
/services/:serviceType/:serviceId

// Edit service
/services/:serviceType/:serviceId/edit

// Add service
/services/:serviceType/add
```

### Route Configuration
```typescript
const routes = [
  {
    path: '/services',
    element: <ManageService />,
  },
  {
    path: '/services/:serviceType',
    element: <ServiceList />,
  },
  {
    path: '/services/:serviceType/:serviceId',
    element: <ServiceDetails />,
  },
  {
    path: '/services/:serviceType/:serviceId/edit',
    element: <EditService />,
  },
  {
    path: '/services/:serviceType/add',
    element: <AddService />,
  },
];
```

### Usage in Component
```typescript
const { serviceType, serviceId } = useParams<{
  serviceType: ServiceType;
  serviceId?: string;
}>();
```

## 🎨 Styling Details

### Service Card (Selection)
```css
/* Card */
.p-8 .bg-white 
.border-2 .border-primary 
.rounded-lg 
.hover:shadow-lg

/* Icon */
.text-[48px] .text-primary

/* Title */
.text-[18px] .font-semibold 
.text-gray-900 
.group-hover:text-primary
```

### Service Table
```css
/* Same as products table */
.px-6 .py-5
.hover:bg-gray-50
```

### Service Image (Edit)
```css
/* Container */
.w-full .max-w-4xl
.aspect-video
.overflow-hidden
.rounded-lg

/* Buttons overlay */
.absolute .top-1/2 .left-1/2
.transform .-translate-x-1/2 .-translate-y-1/2
.flex .gap-3
```

## ✅ Implementation Checklist

### Phase 1: Core Structure (DONE)
- [x] Create service types
- [x] Create main service selection page

### Phase 2: Reusable Components (TODO)
- [ ] ServiceList component (table view)
- [ ] ServiceDetails component (with ratings)
- [ ] EditService component (form with image)
- [ ] AddService component (form without image initially)

### Phase 3: Service-Specific Pages (TODO)
- [ ] Cleaning service routes
- [ ] Electrical service routes
- [ ] Other service type routes

### Phase 4: Integration (TODO)
- [ ] Update routing in App.tsx
- [ ] Connect to state management
- [ ] Add demo data
- [ ] Test all flows

## 🔜 Production Readiness

### API Integration Points
```typescript
// Fetch services by type
GET /api/services?type={serviceType}

// Get service details
GET /api/services/{serviceId}

// Create service
POST /api/services

// Update service
PUT /api/services/{serviceId}

// Delete service
DELETE /api/services/{serviceId}

// Toggle service status
PATCH /api/services/{serviceId}/status
```

### Features to Add
- [ ] Service image upload to server
- [ ] Search functionality
- [ ] Filter by category/price
- [ ] Sort by various fields
- [ ] Bulk operations
- [ ] Export services
- [ ] Service analytics

## 📊 Estimated Scope

- **Total Service Types**: 7
- **Pages per Type**: 4 (List, Details, Edit, Add)
- **Reusable Components**: 5
- **Routes**: ~30 (with all service types)
- **Demo Services**: ~10 per type = 70 total

## 🎯 Next Steps

Due to the extensive scope (70+ services across 7 types), I recommend:

1. **Complete Cleaning & Electrical First** (as provided in Figma)
   - Implement all 4 pages for these 2 types
   - Test the full flow
   - Validate the reusable pattern

2. **Extend to Other Service Types**
   - Use the same components
   - Just change service type param
   - Add service-specific data

3. **Polish & Optimize**
   - Add loading states
   - Error handling
   - Empty states
   - Responsive design

---

**Status**: ✅ Foundation Complete (Main Selection Page)  
**Next**: Implement reusable ServiceList, ServiceDetails, EditService components
**Timeline**: 2-3 hours for full implementation

