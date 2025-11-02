// src/components/landing/HeroCTA.tsx
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { ShinyButton } from '@/components/ui/shiny-button';
import { ArrowRight } from 'lucide-react';

export const HeroCTA = () => {
  const navigate = useNavigate();
  const { isAuthenticated, userType } = useAuthStore();

  // Case 1: User is an authenticated Admin
  if (isAuthenticated && userType === 'admin') {
    return (
      <ShinyButton
        onClick={() => navigate('/admin/dashboard')}
        className="text-base px-8 py-4 relative group"
      >
        <span className="flex items-center gap-2">
          Go to Admin Dashboard
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </ShinyButton>
    );
  }

  // Case 2: User is an authenticated Employee
  if (isAuthenticated && userType === 'employee') {
    return (
      <ShinyButton
        onClick={() => navigate('/onboarding')}
        className="text-base px-8 py-4 relative group"
      >
        <span className="flex items-center gap-2">
          Continue Onboarding
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </ShinyButton>
    );
  }
  
  // Case 3: User is not authenticated
  return (
    <ShinyButton
      onClick={() => navigate('/auth/admin/register')} // Direct new users to sign up
      className="text-base px-8 py-4 relative group"
    >
      <span className="flex items-center gap-2">
        Get Started for Free
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </ShinyButton>
  );
};