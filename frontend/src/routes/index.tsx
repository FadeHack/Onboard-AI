// src/routes/index.tsx
import { useRoutes, type RouteObject } from 'react-router-dom';
import { adminRoutes } from './adminRoutes';
import { employeeRoutes } from './employeeRoutes';
import { publicRoutes } from './publicRoutes';
import ProtectedRoute from './ProtectedRoute';
import LandingPage from '@/pages/public/LandingPage';
import RootRedirector from './RootRedirector';
import PublicOnlyRoute from './PublicOnlyRoute'; // <-- IMPORT

const AppRoutes = () => {
  const routes: RouteObject[] = [
    // --- WRAP PUBLIC AUTH ROUTES ---
    {
      element: <PublicOnlyRoute />,
      children: publicRoutes, // All routes from publicRoutes.tsx are now protected from logged-in users
    },

    // The public landing page is accessible to everyone, so it stays outside the wrapper.
    { path: '/landing', element: <LandingPage /> },

    // Admin protected routes (no change here)
    {
      path: '/admin',
      element: <ProtectedRoute allowedUserType="admin" />,
      children: adminRoutes,
    },

    // Employee protected routes (no change here)
    {
      path: '/onboarding',
      element: <ProtectedRoute allowedUserType="employee" />,
      children: employeeRoutes,
    },
    
    // Root path is handled by the redirector (no change here)
    { path: '/', element: <RootRedirector /> },
    
    // Catch-all 404 (no change here)
    { path: '*', element: <div>404 - Not Found</div> },
  ];

  return useRoutes(routes);
};

export default AppRoutes;