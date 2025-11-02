// src/components/layouts/DashboardLayout.tsx
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  BotMessageSquare, 
  LayoutDashboard, 
  Users, 
  Workflow, 
  LogOut, 
  Menu,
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/employees', icon: Users, label: 'Employees' },
  { href: '/admin/workflows', icon: Workflow, label: 'Workflows' },
];

const DashboardLayout = () => {
  const { clearAuth } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    clearAuth();
    navigate('/auth/login');
  };

  const SidebarContent = () => (
    <>
      {/* Logo Section - Compact */}
      <div className="flex h-14 items-center border-b border-border/40 px-4">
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
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid gap-1 px-3">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all group',
                  isActive 
                    ? 'bg-gradient-to-r from-blue-600/10 to-cyan-600/10 text-foreground' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
              >
                <div className={cn(
                  "h-7 w-7 rounded-md flex items-center justify-center transition-all",
                  isActive 
                    ? "bg-gradient-to-br from-blue-600 to-cyan-600" 
                    : "bg-muted group-hover:bg-muted/80"
                )}>
                  <item.icon className={cn(
                    "h-4 w-4",
                    isActive ? "text-white" : "text-muted-foreground"
                  )} />
                </div>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* AI Assistant Card - Compact */}
        <div className="mx-3 mt-4 rounded-lg bg-gradient-to-br from-blue-600/10 to-cyan-600/10 p-3 border border-blue-600/20">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-7 w-7 rounded-md bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <h3 className="text-sm font-semibold">AI Assistant</h3>
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            Get help with onboarding workflows
          </p>
          <Button size="sm" className="w-full h-8 text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
            Ask AI
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-60 lg:flex-col border-r border-border/40 bg-background shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-60">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header - Compact */}
        <header className="border-b border-border/40 bg-background shrink-0">
          <div className="flex h-14 items-center justify-between px-6">
            {/* Left Section - Mobile Menu */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-9 w-9"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>

            {/* Spacer for desktop */}
            <div className="hidden lg:block" />

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <AnimatedThemeToggler />

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="https://github.com/shadcn.png" alt="Admin" />
                      <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">Toggle user menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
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

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto min-h-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;