import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '@/app/store';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { AppProvider } from '@/contexts/AppContext';
import { ProtectedRoute } from '@/Routes/ProtectedRoute';
import { ROUTES } from '@/Routes/routes';

// Lazy load pages for code splitting
const Login = lazy(() => import('@/pages/Login'));
const VerifyOTP = lazy(() => import('@/pages/VerifyOTP'));
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/ResetPassword'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));

// Lazy load customer pages
const ManageCustomers = lazy(() => import('@/pages/customers/ManageCustomers'));
const CustomerDetails = lazy(() => import('@/pages/customers/CustomerDetails'));
const CustomerBookingDetails = lazy(() => import('@/pages/customers/BookingDetails'));

// Lazy load product pages
const ManageProducts = lazy(() => import('@/pages/products/ManageProducts'));
const ProductDetails = lazy(() => import('@/pages/products/ProductDetails'));
const EditProduct = lazy(() => import('@/pages/products/EditProduct'));
const AddProduct = lazy(() => import('@/pages/products/AddProduct'));
const ManageProductCategory = lazy(() => import('@/pages/products/ManageProductCategory'));
const ManageBrands = lazy(() => import('@/pages/products/ManageBrands'));
const DiscountModule = lazy(() => import('@/pages/products/DiscountModule'));
const AddDiscount = lazy(() => import('@/pages/products/AddDiscount'));
const SupplierModule = lazy(() => import('@/pages/products/SupplierModule'));
const AddSupplier = lazy(() => import('@/pages/products/AddSupplier'));

// Lazy load service pages
const ManageService = lazy(() => import('@/pages/services/ManageService'));
const ServiceList = lazy(() => import('@/pages/services/ServiceList'));
const ServiceDetails = lazy(() => import('@/pages/services/ServiceDetails'));
const EditService = lazy(() => import('@/pages/services/EditService'));
const AddService = lazy(() => import('@/pages/services/AddService'));

// Lazy load booking pages
const ManageBookings = lazy(() => import('@/pages/bookings/ManageBookings'));
const ProductBookings = lazy(() => import('@/pages/bookings/ProductBookings'));

// Lazy load subadmin pages
const ManageSubadmin = lazy(() => import('@/pages/subadmin/ManageSubadmin'));
const EditSubadmin = lazy(() => import('@/pages/subadmin/EditSubadmin'));

// Lazy load feedback pages
const SelectService = lazy(() => import('@/pages/feedback/SelectService'));
const ManageFeedback = lazy(() => import('@/pages/feedback/ManageFeedback'));
const FeedbackDetails = lazy(() => import('@/pages/feedback/FeedbackDetails'));

// Lazy load contact pages
const ManageContactUs = lazy(() => import('@/pages/contact/ManageContactUs'));

// Lazy load CMS pages
const CMS = lazy(() => import('@/pages/cms/CMS'));
const FAQPage = lazy(() => import('@/pages/cms/FAQPage'));
const UserAgreement = lazy(() => import('@/pages/cms/UserAgreement'));
const UserAgreementEdit = lazy(() => import('@/pages/cms/UserAgreementEdit'));
const CancellationPolicy = lazy(() => import('@/pages/cms/CancellationPolicy'));
const CancellationPolicyEdit = lazy(() => import('@/pages/cms/CancellationPolicyEdit'));
const PrivacyPolicy = lazy(() => import('@/pages/cms/PrivacyPolicy'));
const PrivacyPolicyEdit = lazy(() => import('@/pages/cms/PrivacyPolicyEdit'));
const TermsConditions = lazy(() => import('@/pages/cms/TermsConditions'));
const TermsConditionsEdit = lazy(() => import('@/pages/cms/TermsConditionsEdit'));
const Banners = lazy(() => import('@/pages/cms/Banners'));
const BannerSubCategory = lazy(() => import('@/pages/cms/BannerSubCategory'));
const BannerView = lazy(() => import('@/pages/cms/BannerView'));
const BannerEdit = lazy(() => import('@/pages/cms/BannerEdit'));
const QRDownloads = lazy(() => import('@/pages/cms/QRDownloads'));
const AddQR = lazy(() => import('@/pages/cms/AddQR'));
const ContentPage = lazy(() => import('@/pages/cms/ContentPage'));

// Lazy load company pages
const ManageCompanies = lazy(() => import('@/pages/companies/ManageCompanies'));
const CompanyList = lazy(() => import('@/pages/companies/CompanyList'));
const CompanyDetails = lazy(() => import('@/pages/companies/CompanyDetails'));
const StaffInfo = lazy(() => import('@/pages/companies/StaffInfo'));
const PersonalInstructorList = lazy(() => import('@/pages/companies/PersonalInstructorList'));
const PersonalInstructorDetails = lazy(() => import('@/pages/companies/PersonalInstructorDetails'));
const RentAVehicleDetails = lazy(() => import('@/pages/companies/RentAVehicleDetails'));

// Lazy load pricing approval pages
const ManagePricingApprovals = lazy(() => import('@/pages/pricing/ManagePricingApprovals'));
const TurfManagement = lazy(() => import('@/pages/pricing/TurfManagement'));
const TurfDetails = lazy(() => import('@/pages/pricing/TurfDetails'));
const RentAVehicleManagement = lazy(() => import('@/pages/pricing/RentAVehicleManagement'));
const CarDetails = lazy(() => import('@/pages/pricing/CarDetails'));
const YachtDetails = lazy(() => import('@/pages/pricing/YachtDetails'));

// Lazy load commission management pages
const CommissionManagement = lazy(() => import('@/pages/commission/CommissionManagement'));

// Lazy load payment pages
const ManagePayments = lazy(() => import('@/pages/payments/ManagePayments'));
const PaymentList = lazy(() => import('@/pages/payments/PaymentList'));

// Lazy load master module pages
const MasterModule = lazy(() => import('@/pages/master/MasterModule'));

// Lazy load placeholder pages - import named exports
const ComplaintsPage = lazy(() => import('@/pages/ComingSoon').then(m => ({ default: m.ComplaintsPage })));
const SettingsPage = lazy(() => import('@/pages/ComingSoon').then(m => ({ default: m.SettingsPage })));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="text-center">
      <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
      <p className="mt-4 text-font-secondary">Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AuthProvider>
          <AppProvider>
            <BrowserRouter>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Public Routes */}
                  <Route path={ROUTES.LOGIN} element={<Login />} />
                  <Route path={ROUTES.VERIFY_OTP} element={<VerifyOTP />} />
                  <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
                  <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />

                  {/* Protected Routes */}
                  <Route
                    path={ROUTES.DASHBOARD}
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.CUSTOMERS}
                    element={
                      <ProtectedRoute>
                        <ManageCustomers />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customers/:customerId"
                    element={
                      <ProtectedRoute>
                        <CustomerDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customers/:customerId/bookings/:bookingId"
                    element={
                      <ProtectedRoute>
                        <CustomerBookingDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.SERVICES}
                    element={
                      <ProtectedRoute>
                        <ManageService />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/services/:serviceType"
                    element={
                      <ProtectedRoute>
                        <ServiceList />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/services/:serviceType/add"
                    element={
                      <ProtectedRoute>
                        <AddService />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/services/:serviceType/:serviceId"
                    element={
                      <ProtectedRoute>
                        <ServiceDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/services/:serviceType/:serviceId/edit"
                    element={
                      <ProtectedRoute>
                        <EditService />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.PRODUCTS}
                    element={
                      <ProtectedRoute>
                        <ManageProducts />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/add"
                    element={
                      <ProtectedRoute>
                        <AddProduct />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/:productId"
                    element={
                      <ProtectedRoute>
                        <ProductDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/:productId/edit"
                    element={
                      <ProtectedRoute>
                        <EditProduct />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/categories"
                    element={
                      <ProtectedRoute>
                        <ManageProductCategory />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/brands"
                    element={
                      <ProtectedRoute>
                        <ManageBrands />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/discounts"
                    element={
                      <ProtectedRoute>
                        <DiscountModule />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/discounts/add"
                    element={
                      <ProtectedRoute>
                        <AddDiscount />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/discounts/:discountId/edit"
                    element={
                      <ProtectedRoute>
                        <AddDiscount />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/suppliers"
                    element={
                      <ProtectedRoute>
                        <SupplierModule />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/products/suppliers/add"
                    element={
                      <ProtectedRoute>
                        <AddSupplier />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.BOOKINGS}
                    element={
                      <ProtectedRoute>
                        <ManageBookings />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/bookings/products"
                    element={
                      <ProtectedRoute>
                        <ProductBookings />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/bookings/messages"
                    element={
                      <ProtectedRoute>
                        <ManageBookings />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.SUBADMIN}
                    element={
                      <ProtectedRoute>
                        <ManageSubadmin />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/subadmin/add"
                    element={
                      <ProtectedRoute>
                        <EditSubadmin />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/subadmin/:subadminId/edit"
                    element={
                      <ProtectedRoute>
                        <EditSubadmin />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.FEEDBACK}
                    element={
                      <ProtectedRoute>
                        <SelectService />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/feedback/:serviceType"
                    element={
                      <ProtectedRoute>
                        <ManageFeedback />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/feedback/:serviceType/:feedbackId"
                    element={
                      <ProtectedRoute>
                        <FeedbackDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.CONTACT}
                    element={
                      <ProtectedRoute>
                        <ManageContactUs />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.COMPLAINTS}
                    element={
                      <ProtectedRoute>
                        <ComplaintsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.CMS}
                    element={
                      <ProtectedRoute>
                        <CMS />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/faqs"
                    element={
                      <ProtectedRoute>
                        <FAQPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/user-agreement"
                    element={
                      <ProtectedRoute>
                        <UserAgreement />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/user-agreement/edit"
                    element={
                      <ProtectedRoute>
                        <UserAgreementEdit />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/cancellation-policy"
                    element={
                      <ProtectedRoute>
                        <CancellationPolicy />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/cancellation-policy/edit"
                    element={
                      <ProtectedRoute>
                        <CancellationPolicyEdit />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/privacy-policy"
                    element={
                      <ProtectedRoute>
                        <PrivacyPolicy />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/privacy-policy/edit"
                    element={
                      <ProtectedRoute>
                        <PrivacyPolicyEdit />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/terms-condition"
                    element={
                      <ProtectedRoute>
                        <TermsConditions />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/terms-condition/edit"
                    element={
                      <ProtectedRoute>
                        <TermsConditionsEdit />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/banners"
                    element={
                      <ProtectedRoute>
                        <Banners />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/banners/:type/:category"
                    element={
                      <ProtectedRoute>
                        <BannerSubCategory />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/banners/:type/:category/:subCategory"
                    element={
                      <ProtectedRoute>
                        <BannerView />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/banners/:type/:category/:subCategory/edit"
                    element={
                      <ProtectedRoute>
                        <BannerEdit />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/qr-downloads"
                    element={
                      <ProtectedRoute>
                        <QRDownloads />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/qr-downloads/add"
                    element={
                      <ProtectedRoute>
                        <AddQR />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/cms/:pageType"
                    element={
                      <ProtectedRoute>
                        <ContentPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-payments"
                    element={
                      <ProtectedRoute>
                        <ManagePayments />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-payments/:serviceType"
                    element={
                      <ProtectedRoute>
                        <PaymentList />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path={ROUTES.MASTER}
                    element={
                      <ProtectedRoute>
                        <MasterModule />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies"
                    element={
                      <ProtectedRoute>
                        <ManageCompanies />
                      </ProtectedRoute>
                    }
                  />
                  {/* Personal Driving Instructor - Individual instructors not companies */}
                  <Route
                    path="/manage-companies/personal-driving-instructor"
                    element={
                      <ProtectedRoute>
                        <PersonalInstructorList />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/personal-driving-instructor/:instructorId"
                    element={
                      <ProtectedRoute>
                        <PersonalInstructorDetails />
                      </ProtectedRoute>
                    }
                  />
                  {/* Rent a Vehicle - Uses custom details page for vehicle fleet */}
                  <Route
                    path="/manage-companies/rent-a-vehicle"
                    element={
                      <ProtectedRoute>
                        <CompanyList />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/rent-a-vehicle/:companyId"
                    element={
                      <ProtectedRoute>
                        <RentAVehicleDetails />
                      </ProtectedRoute>
                    }
                  />
                  {/* Default company routes for other service types */}
                  <Route
                    path="/manage-companies/:serviceType"
                    element={
                      <ProtectedRoute>
                        <CompanyList />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/:serviceType/:companyId"
                    element={
                      <ProtectedRoute>
                        <CompanyDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/:serviceType/:companyId/staff/:staffId"
                    element={
                      <ProtectedRoute>
                        <StaffInfo />
                      </ProtectedRoute>
                    }
                  />
                  {/* Pricing Approvals routes */}
                  <Route
                    path="/manage-companies/pricing-approvals"
                    element={
                      <ProtectedRoute>
                        <ManagePricingApprovals />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/pricing-approvals/turf"
                    element={
                      <ProtectedRoute>
                        <TurfManagement />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/pricing-approvals/turf/:turfId"
                    element={
                      <ProtectedRoute>
                        <TurfDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/pricing-approvals/rent-a-vehicle"
                    element={
                      <ProtectedRoute>
                        <RentAVehicleManagement />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/pricing-approvals/rent-a-vehicle/car/:carId"
                    element={
                      <ProtectedRoute>
                        <CarDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/manage-companies/pricing-approvals/rent-a-vehicle/yacht/:yachtId"
                    element={
                      <ProtectedRoute>
                        <YachtDetails />
                      </ProtectedRoute>
                    }
                  />
                  {/* Commission Management route */}
                  <Route
                    path="/manage-companies/commission-management"
                    element={
                      <ProtectedRoute>
                        <CommissionManagement />
                      </ProtectedRoute>
                    }
                  />

                  {/* Default redirect */}
                  <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.DASHBOARD} replace />} />

                  {/* Catch all - redirect to login */}
                  <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </AppProvider>
        </AuthProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;

