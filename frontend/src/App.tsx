import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from "sonner";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Dashboard } from "./pages/dashboard/dashboard";
import { LandingPage } from "./pages/landing/LandingPage";
import { GoalDetails } from "./pages/goals/[id]";
import { AuthPage } from "./pages/user/AuthPage";
import { ProtectedRoute } from "./components/route/ProtectecRoute";
import { PremiumRoute } from "./components/route/PremiumRoute";
import { AdminRoute } from "./components/route/AdminRoute";
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { ConfirmPaymentPage } from './pages/payment/ConfirmPayment';
import { SubscriptionSuccessPage } from './pages/subscription/SubscriptionSuccessPage';
import { BlogPage } from './pages/blog/BlogPage';
import { BlogPostPage } from './pages/blog/BlogPostPage';
import { StorePage } from './pages/store/StorePage';
import { PricingPage } from './pages/pricing/PricingPage';
import { SubscriptionPage } from './pages/account/SubscriptionPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/dashboard/AdminDashboard';
import { AdminBlogPage } from './pages/admin/blog/AdminBlogPage';
import { AdminStorePage } from './pages/admin/store/AdminStorePage';
import { AdminUsersPage } from './pages/admin/users/AdminUsersPage';
import { AdminSubscriptionsPage } from './pages/admin/subscriptions/AdminSubscriptionsPage';
import { AnalyticsPage } from './pages/analytics/AnalyticsPage';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Toaster richColors position="top-right" />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />}/>
          <Route path="/reset-password" element={<ResetPasswordPage />}/>

          {/* Premium-only routes */}
          <Route element={<PremiumRoute />}>
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
          </Route>

          {/* Protected user routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/goals/:id" element={<GoalDetails />} />
            <Route path="/store" element={<StorePage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/payment/success" element={<ConfirmPaymentPage />} />
            <Route path="/subscription/success" element={<SubscriptionSuccessPage />} />
            <Route path="/account/subscription" element={<SubscriptionPage />} />
          </Route>

          {/* Admin routes */}
          <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/blog" element={<AdminBlogPage />} />
              <Route path="/admin/store" element={<AdminStorePage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route path="/admin/subscriptions" element={<AdminSubscriptionsPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
