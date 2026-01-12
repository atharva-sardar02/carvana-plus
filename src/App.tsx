import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { ChatProvider } from '@/context/ChatContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import ScrollToTop from '@/components/ScrollToTop';
import ChatWidget from '@/components/chat/ChatWidget';
import MainLayout from '@/components/layout/MainLayout';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminRoute from '@/components/auth/AdminRoute';
import SignInPage from '@/pages/SignInPage';
import SignUpPage from '@/pages/SignUpPage';
import HomePage from '@/pages/HomePage';
import InventoryPage from '@/pages/InventoryPage';
import VehicleDetailPage from '@/pages/VehicleDetailPage';
import CartPage from '@/pages/CartPage';
import FavoritesPage from '@/pages/FavoritesPage';
import CheckoutPage from '@/pages/CheckoutPage';
import OrderConfirmationPage from '@/pages/OrderConfirmationPage';
import OrdersPage from '@/pages/OrdersPage';
import SellTradePage from '@/pages/SellTradePage';
import FinancingPage from '@/pages/FinancingPage';
import SeedDataPage from '@/pages/SeedDataPage';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import VehicleManagement from '@/pages/admin/VehicleManagement';
import VehicleForm from '@/pages/admin/VehicleForm';
import OrdersManagement from '@/pages/admin/OrdersManagement';
import InquiriesManagement from '@/pages/admin/InquiriesManagement';
import './index.css';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <FavoritesProvider>
              <ChatProvider>
                <Routes>
                  {/* Public routes with layout */}
                <Route element={<MainLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/signin" element={<SignInPage />} />
                  <Route path="/signup" element={<SignUpPage />} />
                  <Route path="/inventory" element={<InventoryPage />} />
                  <Route path="/vehicles/:id" element={<VehicleDetailPage />} />
                  <Route path="/sell-trade" element={<SellTradePage />} />
                  <Route path="/financing" element={<FinancingPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/favorites" element={<FavoritesPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
                  <Route path="/orders" element={<OrdersPage />} />
                  <Route path="/seed-data" element={<SeedDataPage />} />
                </Route>

                  {/* Admin routes */}
                  <Route
                    path="/admin"
                    element={
                      <AdminRoute>
                        <AdminLayout />
                      </AdminRoute>
                    }
                  >
                    <Route index element={<AdminDashboard />} />
                    <Route path="vehicles" element={<VehicleManagement />} />
                    <Route path="vehicles/new" element={<VehicleForm />} />
                    <Route path="vehicles/edit/:id" element={<VehicleForm />} />
                    <Route path="orders" element={<OrdersManagement />} />
                    <Route path="inquiries" element={<InquiriesManagement />} />
                  </Route>
                </Routes>
                <ScrollToTop />
                <ChatWidget />
                <Toaster 
                  position="top-right"
                  toastOptions={{
                    duration: 3000,
                    style: {
                      background: '#333',
                      color: '#fff',
                    },
                    success: {
                      iconTheme: {
                        primary: '#10b981',
                        secondary: '#fff',
                      },
                    },
                    error: {
                      iconTheme: {
                        primary: '#ef4444',
                        secondary: '#fff',
                      },
                    },
                  }}
                />
              </ChatProvider>
            </FavoritesProvider>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
