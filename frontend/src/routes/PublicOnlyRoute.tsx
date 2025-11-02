// src/routes/PublicOnlyRoute.tsx
import { useAuthStore } from '@/store/authStore';
import { Navigate, Outlet } from 'react-router-dom';

const PublicOnlyRoute = () => {
  const { isAuthenticated, userType } = useAuthStore();

  if (isAuthenticated) {
    // If the user is already logged in, redirect them to their dashboard
    const homePath = userType === 'admin' ? '/admin/dashboard' : '/onboarding';
    console.log(`[PublicOnlyRoute] User is already authenticated. Redirecting to ${homePath}`);
    return <Navigate to={homePath} replace />;
  }

  // If the user is not authenticated, render the requested public page (e.g., Login, Register)
  return <Outlet />;
};

export default PublicOnlyRoute;