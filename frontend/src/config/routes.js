// src/config/routes.js
import React from 'react';
import { lazy } from 'react';

// ===== PUBLIC PAGES =====
// Lazy load pages for better performance
const HomePage = lazy(() => import('../pages/Home/HomePage'));
const ApplicationPage = lazy(() => import('../pages/Application/ApplicationPage'));
const ApplicationSuccess = lazy(() => import('../pages/Application/ApplicationSuccess'));
const TrackPage = lazy(() => import('../pages/Track/TrackPage'));
const BlogPage = lazy(() => import('../pages/Blog/BlogPage'));
const BlogDetail = lazy(() => import('../pages/Blog/BlogDetail'));
const PartnerPage = lazy(() => import('../pages/Partner/PartnerPage'));
const PartnerApply = lazy(() => import('../pages/Partner/PartnerApply'));
const PartnerDashboard = lazy(() => import('../pages/Partner/PartnerDashboard'));
const AboutPage = lazy(() => import('../pages/About/AboutPage'));
const ContactPage = lazy(() => import('../pages/Contact/ContactPage'));
const FAQPage = lazy(() => import('../pages/FAQ/FAQPage'));
const PaymentPage = lazy(() => import('../pages/Payment/PaymentPage'));
const PaymentSuccess = lazy(() => import('../pages/Payment/PaymentSuccess'));
const PaymentCancel = lazy(() => import('../pages/Payment/PaymentCancel'));

// ===== ADMIN PAGES =====
const AdminLogin = lazy(() => import('../pages/Admin/AdminLogin'));
const AdminPage = lazy(() => import('../pages/Admin/AdminPage'));
const AdminApplications = lazy(() => import('../pages/Admin/AdminApplications'));
const AdminPartners = lazy(() => import('../pages/Admin/AdminPartners'));
const AdminBlog = lazy(() => import('../pages/Admin/AdminBlog'));
const AdminBlogCreate = lazy(() => import('../pages/Admin/AdminBlogCreate'));
const AdminBlogEdit = lazy(() => import('../pages/Admin/AdminBlogEdit'));
const AdminSEO = lazy(() => import('../pages/Admin/AdminSEO'));
const AdminSettings = lazy(() => import('../pages/Admin/AdminSettings'));

// ===== PARTNER PAGES =====
const PartnerApplications = lazy(() => import('../pages/Partner/PartnerApplications'));
const PartnerClients = lazy(() => import('../pages/Partner/PartnerClients'));
const PartnerCommission = lazy(() => import('../pages/Partner/PartnerCommission'));
const PartnerReports = lazy(() => import('../pages/Partner/PartnerReports'));
const PartnerSettings = lazy(() => import('../pages/Partner/PartnerSettings'));

// ===== ROUTE CONFIGURATION =====
export const routes = {
  // Public Routes
  public: [
    { path: '/', element: HomePage, title: 'Home' },
    { path: '/apply', element: ApplicationPage, title: 'Apply for eTA' },
    { path: '/apply/success', element: ApplicationSuccess, title: 'Application Submitted' },
    { path: '/track', element: TrackPage, title: 'Track Application' },
    { path: '/blog', element: BlogPage, title: 'Blog' },
    { path: '/blog/:slug', element: BlogDetail, title: 'Blog Post' },
    { path: '/partner', element: PartnerPage, title: 'Partner Program' },
    { path: '/partner/apply', element: PartnerApply, title: 'Apply as Partner' },
    { path: '/about', element: AboutPage, title: 'About Us' },
    { path: '/contact', element: ContactPage, title: 'Contact Us' },
    { path: '/faq', element: FAQPage, title: 'FAQ' },
    { path: '/payment/:id', element: PaymentPage, title: 'Payment' },
    { path: '/payment/success', element: PaymentSuccess, title: 'Payment Successful' },
    { path: '/payment/cancel', element: PaymentCancel, title: 'Payment Cancelled' },
    { path: '/admin/login', element: AdminLogin, title: 'Admin Login' },
  ],

  // Admin Routes (Protected)
  admin: [
    { path: '/admin', element: AdminPage, title: 'Admin Dashboard' },
    { path: '/admin/applications', element: AdminApplications, title: 'Manage Applications' },
    { path: '/admin/partners', element: AdminPartners, title: 'Manage Partners' },
    { path: '/admin/blog', element: AdminBlog, title: 'Manage Blog' },
    { path: '/admin/blog/new', element: AdminBlogCreate, title: 'Create Blog Post' },
    { path: '/admin/blog/edit/:id', element: AdminBlogEdit, title: 'Edit Blog Post' },
    { path: '/admin/seo', element: AdminSEO, title: 'SEO Settings' },
    { path: '/admin/settings', element: AdminSettings, title: 'Settings' },
  ],

  // Partner Routes (Protected)
  partner: [
    { path: '/partner', element: PartnerPage, title: 'Partner Program' }, 
    { path: '/partner/dashboard', element: PartnerDashboard, title: 'Partner Dashboard' },
    { path: '/partner/applications', element: PartnerApplications, title: 'Partner Applications' },
    { path: '/partner/clients', element: PartnerClients, title: 'Partner Clients' },
    { path: '/partner/commission', element: PartnerCommission, title: 'Partner Commission' },
    { path: '/partner/reports', element: PartnerReports, title: 'Partner Reports' },
    { path: '/partner/settings', element: PartnerSettings, title: 'Partner Settings' },
  ],
};

// ===== HELPER FUNCTIONS =====
export const getRouteByPath = (path) => {
  const allRoutes = [...routes.public, ...routes.admin, ...routes.partner];
  return allRoutes.find(route => route.path === path);
};

export const getPageTitle = (path) => {
  const route = getRouteByPath(path);
  return route?.title || 'eTAhelp Kenya';
};










