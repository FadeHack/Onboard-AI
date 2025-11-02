// src/components/layouts/OnboardingLayout.tsx
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { 
  BotMessageSquare, 
  LogOut,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import { useAuthStore } from '@/store/authStore';

const OnboardingLayout = () => {
  const { clearAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate('/auth/employee/login');
  };

  return (
    <div className="h-screen w-full flex flex-col bg-background overflow-hidden">
      {/* Compact Top Header */}
      <header className="border-b border-border/40 bg-background shrink-0">
        <div className="flex h-14 items-center justify-between px-6">
          {/* Left Section - Brand */}
          <Link to="/landing" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
                <BotMessageSquare className="h-4 w-4 text-white" />
              </div>
              <Sparkles className="h-2.5 w-2.5 text-blue-600 dark:text-blue-400 absolute -top-0.5 -right-0.5 animate-pulse" />
            </div>
            <span className="font-bold text-lg">
              Onboarding Portal
            </span>
          </Link>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <AnimatedThemeToggler />

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full h-9 w-9">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-xs">E</AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content Area - Takes remaining height */}
      <main className="flex-1 p-4 min-h-0 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default OnboardingLayout;