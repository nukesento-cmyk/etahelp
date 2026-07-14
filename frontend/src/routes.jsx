import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Components
import Landing from './components/landing/Landing';
import ApplicationForm from './components/application/ApplicationForm';
import StatusTracker from './components/tracking/StatusTracker';
import Partner from './components/partner/Partner';
import PaymentSuccess from './components/payment/PaymentSuccess';
import PaymentCancel from './components/payment/PaymentCancel';

// Admin Components
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import ApplicationsList from './components/admin/ApplicationsList';
import ApplicationDetail from './components/admin/ApplicationDetail';
import PartnersList from './components/admin/PartnersList';
import PartnerDetail from './components/admin/PartnerDetail';

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

export const AppRoutes = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/apply" element={<ApplicationForm />} />
        <Route path="/track/:orderRef" element={<StatusTracker />} />
        <Route path="/track" element={<StatusTracker />} />
        <Route path="/partner" element={<Partner />} />
        
        {/* Payment Routes */}
        <Route path="/payment/success" element={<PaymentSuccess />} />
        <Route path="/payment/cancel" element={<PaymentCancel />} />
        
        {/* Admin Routes - Protected */}
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminLayout><AdminDashboard /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/dashboard" element={
          <ProtectedRoute>
            <AdminLayout><AdminDashboard /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/applications" element={
          <ProtectedRoute>
            <AdminLayout><ApplicationsList /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/applications/:id" element={
          <ProtectedRoute>
            <AdminLayout><ApplicationDetail /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/partners" element={
          <ProtectedRoute>
            <AdminLayout><PartnersList /></AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/partners/:id" element={
          <ProtectedRoute>
            <AdminLayout><PartnerDetail /></AdminLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </AuthProvider>
  );
};