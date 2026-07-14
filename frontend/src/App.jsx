// src/App.jsx
import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { routes } from './config/routes';
import Layout from './components/layout/Layout';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import Loading from './components/common/Loading';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Suspense fallback={<Loading fullScreen />}>
            <Routes>
              {/* Public Routes with Main Layout */}
              {routes.public.map(({ path, element: Element }) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    <Layout>
                      <Element />
                    </Layout>
                  }
                />
              ))}

              {/* Admin Routes with Admin Layout */}
              {routes.admin.map(({ path, element: Element }) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    <ProtectedRoute>
                      <AdminLayout>
                        <Element />
                      </AdminLayout>
                    </ProtectedRoute>
                  }
                />
              ))}

              {/* Partner Routes with Partner Layout */}
              {routes.partner.map(({ path, element: Element }) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <Element />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
              ))}

              {/* 404 - Not Found */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 5000,
              style: {
                background: 'rgba(0,0,0,0.8)',
                color: '#E8E8F0',
                border: '1px solid rgba(255,255,255,0.06)',
                backdropFilter: 'blur(10px)',
              },
            }}
          />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;