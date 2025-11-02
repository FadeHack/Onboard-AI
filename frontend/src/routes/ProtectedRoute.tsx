// src/routes/ProtectedRoute.tsx
import { useAuthStore } from '@/store/authStore';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

interface ProtectedRouteProps {
  allowedUserType: 'admin' | 'employee';
}

const ProtectedRoute = ({ allowedUserType }: ProtectedRouteProps) => {
  const { isAuthenticated, userType } = useAuthStore();
  const location = useLocation();

  const loginPath = allowedUserType === 'admin' ? '/auth/admin/login' : '/auth/employee/login';

  if (!isAuthenticated) {
    // Redirect them to the login page, but save the current location they were
    // trying to go to. This allows us to redirect them back after login.
    console.log(`[ProtectedRoute] User is not authenticated. Redirecting to ${loginPath}`);
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  if (userType !== allowedUserType) {
    // If logged in but with the wrong role, redirect to their correct dashboard.
    // This prevents an admin from accessing employee pages and vice versa.
    const homePath = userType === 'admin' ? '/admin/dashboard' : '/onboarding';
    console.log(`[ProtectedRoute] Wrong user type. User is '${userType}', needed '${allowedUserType}'. Redirecting to ${homePath}`);
    return <Navigate to={homePath} replace />;
  }

  // If everything is fine, render the requested component.
  return <Outlet />;
};

export default ProtectedRoute;