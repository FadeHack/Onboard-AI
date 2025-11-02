// src/routes/RootRedirector.tsx
import { useAuthStore } from "@/store/authStore";
import { Navigate } from "react-router-dom";

const RootRedirector = () => {
    const { isAuthenticated, userType } = useAuthStore();

   if (isAuthenticated) {
    const homePath = userType === 'admin' ? '/admin/dashboard' : '/onboarding';
    return <Navigate to={homePath} replace />;
}
// This is correct. It sends anonymous users to the landing page.
return <Navigate to="/landing" replace />;
};

export default RootRedirector;