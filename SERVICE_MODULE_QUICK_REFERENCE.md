# Service Module - Quick Reference Guide

## 🚀 Quick Start

### Access the Module
```
1. Run: npm run dev
2. Navigate to: http://localhost:5173
3. Login with demo credentials
4. Click "Manage Service" in sidebar
```

## 📍 Routes

### Main Pages
```
/services                              → Service selection (7 cards)
/services/cleaning                     → Cleaning services list
/services/electrical                   → Electrical services list
/services/plumbing                     → Plumbing services list
/services/rent-a-vehicle               → Vehicle rental services
/services/turf-booking                 → Turf booking services
/services/personal-driving-instructor  → Driving instructor services
/services/gas-cylinder-booking         → Gas cylinder services
```

### Detail Pages
```
/services/{type}/{id}                  → Service details
/services/{type}/{id}/edit             → Edit service
/services/{type}/add                   → Add new service
```

### Example URLs
```
/services/cleaning/clean-1             → View cleaning service #1
/services/cleaning/clean-1/edit        → Edit cleaning service #1
/services/electrical/add               → Add new electrical service
```

## 🎨 UI Components

### Service Card (Main Page)
- **Size**: Full width, 3-column grid
- **Click Action**: Navigate to service type list
- **Hover**: Shadow effect

### Service Table
- **Columns**: SR No, Category, Details, Price, Image, Rating, Actions
- **Actions**: 
  - 👁️ View (navigate to details)
  - ✏️ Edit (navigate to edit form)
  - 🔘 Toggle (activate/deactivate)
- **Top Bar**:
  - 🔍 Search (left)
  - ➕ Add Service (right, primary button)

### Service Details
- **Sections**:
  - Hero Image (full width, 400px)
  - Info Grid (4 columns: Category, Created, Updated, Price)
  - Service Details
  - Rating Distribution (5 progress bars)
  - Customer Reviews (list)
- **Actions**:
  - ✏️ Edit (top right, bordered button)

### Edit/Add Form
- **Image Section**: 
  - Upload area (400px height)
  - Replace button (white)
  - Delete button (red)
- **Form Fields**:
  - Service Category (dropdown)
  - Service Details (text input)
  - Price (with OMR prefix)
  - Description (textarea)
- **Actions**:
  - Cancel (gray)
  - Save (primary)

## 🔄 User Flows

### Flow 1: View Services
```
1. Click "Manage Service" in sidebar
2. Select service type (e.g., "Cleaning")
3. See table of cleaning services
4. Click "View" icon on any service
5. See full service details with ratings
```

### Flow 2: Add New Service
```
1. Navigate to service type (e.g., /services/cleaning)
2. Click "Add Service" button (top right)
3. Upload service image
4. Fill in form fields:
   - Select category
   - Enter details
   - Set price
   - Write description
5. Click "Save"
6. Return to service list
```

### Flow 3: Edit Service
```
1. Navigate to service list
2. Click "Edit" icon on any service
3. Modify fields as needed
4. Replace image (optional)
5. Click "Save"
6. Return to service list
```

### Flow 4: Toggle Service Status
```
1. Navigate to service list
2. Find service to toggle
3. Click toggle switch in Actions column
4. Service status changes (active ↔ inactive)
```

## 📊 Demo Data

### Cleaning Services (10 items)
- Home Cleaning - OMR 250
- Plumbing Repair - OMR 250
- Electrical Work - OMR 250
- (7 more...)

### Electrical Services (10 items)
- Fan Installation/Repair - OMR 250
- New wiring, rewiring - OMR 250
- (8 more...)

### Other Service Types
- Demo data will be displayed when implemented
- Currently shows placeholder data

## 🎯 Key Features

### ✅ Implemented
- Service selection grid
- Service list table with search
- Service details with ratings
- Add service form
- Edit service form
- Image upload/replace/delete
- Toggle service status
- Breadcrumb navigation
- Pagination controls
- Rating distribution display
- Customer reviews list

### 🔄 In Progress (Demo Mode)
- Search functionality (UI ready)
- Filter options (UI ready)
- Actual API integration (endpoints defined)

## 🔧 Technical Details

### Service Types (TypeScript)
```typescript
type ServiceType = 
  | 'cleaning' 
  | 'electrical' 
  | 'plumbing' 
  | 'rent-a-vehicle' 
  | 'turf-booking' 
  | 'personal-driving-instructor' 
  | 'gas-cylinder-booking';
```

### Service Interface
```typescript
interface Service {
  id: string;
  serviceType: ServiceType;
  serviceCategory: string;
  serviceDetails: string;
  price: number;
  currency: string;
  image: string;
  rating: number;
  totalReviews: number;
  category: string;
  createdDate: string;
  lastUpdated: string;
  description: string;
  status: 'active' | 'inactive';
  ratingDistribution?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  reviews?: ServiceReview[];
}
```

## 🎨 Styling Reference

### Colors
```css
Primary: text-primary, bg-primary, border-primary
Gray: text-gray-600, bg-gray-50, border-gray-200
Yellow: text-yellow-500 (ratings)
Red: bg-red-500 (delete)
```

### Typography
```css
Headers: text-[24px] font-semibold
Subheaders: text-[20px] font-semibold
Body: text-[14px] or text-[16px]
Labels: text-[14px] font-medium
```

### Spacing
```css
Large: gap-8, mb-8
Medium: gap-6, mb-6
Small: gap-3, mb-3
Padding: px-6 py-5 (table), px-4 py-2.5 (inputs)
```

## 🐛 Troubleshooting

### Issue: Service list is empty
**Solution**: Demo data is hardcoded. Check `getDemoServices()` function in `ServiceList.tsx`

### Issue: Images not loading
**Solution**: Demo uses Unsplash CDN. Check internet connection or replace with local images.

### Issue: Route not found
**Solution**: Verify service type in URL matches `ServiceType` enum values (lowercase, hyphenated)

### Issue: Form not saving
**Solution**: In demo mode, save action only logs to console. Check browser console for confirmation.

### Issue: Search not working
**Solution**: Search UI is implemented but functionality is in demo mode. Filter logic ready for API integration.

## 📞 Support

### Files to Check
- Types: `src/types/service.types.ts`
- Main Page: `src/pages/services/ManageService.tsx`
- List: `src/pages/services/ServiceList.tsx`
- Details: `src/pages/services/ServiceDetails.tsx`
- Edit: `src/pages/services/EditService.tsx`
- Add: `src/pages/services/AddService.tsx`
- Routes: `src/App.tsx` (lines 35-40, 112-151)

### Common Modifications

#### Add New Service Type
```typescript
// 1. Update ServiceType in service.types.ts
type ServiceType = ... | 'new-type';

// 2. Add to SERVICE_CATEGORIES in ManageService.tsx
{
  id: 'new-type',
  type: 'new-type',
  name: 'New Type',
  icon: '🆕',
  route: '/services/new-type',
}

// 3. Add to getServiceCategories() in EditService.tsx and AddService.tsx
'new-type': ['Category 1', 'Category 2', ...]

// 4. Add demo data in getDemoServices() in ServiceList.tsx
```

#### Change Demo Data
```typescript
// Edit getDemoServices() in ServiceList.tsx
const cleaningServices: Service[] = [
  {
    id: 'clean-custom',
    serviceCategory: 'My Custom Service',
    // ... other fields
  },
];
```

#### Customize Styling
```typescript
// Edit Tailwind classes in component files
// Main colors defined in tailwind.config.js:
primary: '#17a2b8' (teal/cyan)
```

## 🎯 Testing Checklist

### Before Deployment
- [ ] All 7 service types navigate correctly
- [ ] Images display properly
- [ ] Forms validate inputs
- [ ] Breadcrumbs work
- [ ] Toggle switches respond
- [ ] Edit pre-populates data
- [ ] Add creates new entry
- [ ] Pagination shows correctly
- [ ] Rating distribution renders
- [ ] Reviews display properly

### Browser Compatibility
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Responsive Design
- [ ] Desktop (1920px+)
- [ ] Laptop (1366px)
- [ ] Tablet (768px)
- [ ] Mobile (375px)

## 📈 Performance

### Load Times (Expected)
- Main service page: < 1s
- Service list: < 1s
- Service details: < 1.5s
- Form pages: < 1s

### Optimization Tips
1. Enable image lazy loading
2. Implement virtual scrolling for long lists
3. Add skeleton loaders
4. Cache service data
5. Debounce search input

## 🔐 Security Notes

### Before Production
1. Implement authentication checks
2. Add role-based permissions
3. Validate all form inputs server-side
4. Sanitize user-generated content
5. Implement rate limiting
6. Add CSRF protection
7. Secure image upload endpoint
8. Validate file types and sizes

---

**Last Updated**: Implementation Complete  
**Version**: 1.0.0  
**Status**: ✅ Ready for Development & Testing

