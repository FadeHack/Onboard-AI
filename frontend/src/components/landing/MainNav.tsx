// src/components/landing/MainNav.tsx
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';
import { BotMessageSquare, Sparkles } from 'lucide-react';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';

export function MainNav() {
  const { isAuthenticated, userType } = useAuthStore();
  const navigate = useNavigate();

  const handleDashboardClick = () => {
    const path = userType === 'admin' ? '/admin/dashboard' : '/onboarding';
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
              <BotMessageSquare className="h-4 w-4 text-white" />
            </div>
            <Sparkles className="h-2.5 w-2.5 text-blue-600 dark:text-blue-400 absolute -top-0.5 -right-0.5 animate-pulse" />
          </div>
          <span className="font-bold text-lg">
            OnboardAI
          </span>
        </Link>

        {/* Right Section */}
        <div className="flex flex-1 items-center justify-end gap-2">
          {/* Animated Theme Toggle */}
          <AnimatedThemeToggler />

          {isAuthenticated ? (
            <Button 
              onClick={handleDashboardClick}
              size="sm"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
            >
              Go to Dashboard
            </Button>
          ) : (
            <>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate('/auth/employee/login')}
                className="hover:bg-accent"
              >
                Employee Login
              </Button>
              <Button 
                onClick={() => navigate('/auth/admin/login')}
                size="sm"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
              >
                Admin Login
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}