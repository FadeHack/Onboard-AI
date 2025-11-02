// src/routes/employeeRoutes.tsx
import { type RouteObject } from 'react-router-dom';
import OnboardingLayout from '@/components/layouts/OnboardingLayout';
import OnboardingPage from '@/pages/onboarding/OnboardingPage';

export const employeeRoutes: RouteObject[] = [
  {
    path: '', // This is the parent path
    element: <OnboardingLayout />,
    children: [
      // The index route will render at /onboarding
      { index: true, element: <OnboardingPage /> },
      // Add other employee-specific pages here if needed in the future
    ],
  },
];