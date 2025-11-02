// src/routes/publicRoutes.tsx
import AdminLoginPage from '@/pages/auth/AdminLoginPage';
import AdminRegisterPage from '@/pages/auth/AdminRegisterPage'; 
import EmployeeLoginPage from '@/pages/auth/EmployeeLoginPage';
import { type RouteObject } from 'react-router-dom';

export const publicRoutes: RouteObject[] = [
  { path: '/auth/admin/login', element: <AdminLoginPage /> },
  { path: '/auth/admin/register', element: <AdminRegisterPage /> },
  { path: '/auth/employee/login', element: <EmployeeLoginPage /> },
];