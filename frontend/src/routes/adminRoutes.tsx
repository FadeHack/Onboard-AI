// src/routes/adminRoutes.tsx
import { type RouteObject } from 'react-router-dom';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import EmployeesPage from '@/pages/admin/EmployeesPage';
import WorkflowsPage from '@/pages/admin/WorkflowsPage'; 
import WorkflowDetailPage from '@/pages/admin/WorkflowDetailPage';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';

export const adminRoutes: RouteObject[] = [
  {
    path: '',
    element: <DashboardLayout />,
    children: [
      { path: 'dashboard', element: <AdminDashboardPage /> },
      { path: 'employees', element: <EmployeesPage /> },
      { path: 'workflows', element: <WorkflowsPage /> }, // Main page
      { path: 'workflows/:id', element: <WorkflowDetailPage /> }, // Detail page
    ],
  },
];