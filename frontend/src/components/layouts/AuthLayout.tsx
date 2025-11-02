// src/components/auth/AuthLayout.tsx
import { Link, useLocation } from 'react-router-dom';
import { BotMessageSquare, Sparkles, Shield, ArrowLeft, UserCircle, Calendar, Rocket } from 'lucide-react';
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern';
import { cn } from '@/lib/utils';
import { type ReactNode, useMemo } from 'react';

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  showBackButton?: boolean;
}

const adminFeatures: Feature[] = [
  {
    icon: <Shield className="h-6 w-6 text-white" />,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance-ready infrastructure"
  },
  {
    icon: <BotMessageSquare className="h-6 w-6 text-white" />,
    title: "AI-Powered Automation",
    description: "Let AI handle repetitive tasks while you focus on strategy"
  },
  {
    icon: <Sparkles className="h-6 w-6 text-white" />,
    title: "Real-Time Analytics",
    description: "Track onboarding progress and employee engagement metrics"
  }
];

const employeeFeatures: Feature[] = [
  {
    icon: <UserCircle className="h-6 w-6 text-white" />,
    title: "Personalized Experience",
    description: "Your onboarding journey tailored just for you"
  },
  {
    icon: <Calendar className="h-6 w-6 text-white" />,
    title: "Smart Scheduling",
    description: "Automatic meeting setup and calendar integration"
  },
  {
    icon: <Rocket className="h-6 w-6 text-white" />,
    title: "Quick Start",
    description: "Get up to speed faster with AI-guided onboarding"
  }
];

export function AuthLayout({ 
  children, 
  title, 
  subtitle, 
  showBackButton = true,
}: AuthLayoutProps) {
  const location = useLocation();
  
  // Determine if this is an admin or employee page based on URL
  const isAdminPage = useMemo(() => {
    return location.pathname.includes('/admin');
  }, [location.pathname]);

  const isEmployeePage = useMemo(() => {
    return location.pathname.includes('/employee');
  }, [location.pathname]);

  // Set content based on page type
  const leftTitleLine1 = isAdminPage ? "Welcome to Your" : isEmployeePage ? "Welcome to Your" : "Welcome to";
  const leftTitleLine2 = isAdminPage ? "Admin Portal" : isEmployeePage ? "Employee Portal" : "OnboardAI";
  const leftSubtitle = isAdminPage 
    ? "Manage your entire onboarding ecosystem from one powerful dashboard"
    : isEmployeePage 
    ? "Start your journey with us. Everything you need for a smooth onboarding experience"
    : "AI-powered onboarding automation";
  
  const features = isAdminPage ? adminFeatures : isEmployeePage ? employeeFeatures : adminFeatures;

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Visual Section */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 overflow-hidden">
        {/* Animated Background */}
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            'mask-[radial-gradient(ellipse_at_center,white,transparent)]',
            'absolute inset-0 h-full w-full'
          )}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          {/* Logo */}
          <Link to="/" className="absolute top-8 left-8 flex items-center space-x-2 group">
            <div className="relative">
              <BotMessageSquare className="h-8 w-8 text-white transition-transform group-hover:scale-110" />
              <Sparkles className="h-3 w-3 text-white absolute -top-1 -right-1 animate-pulse" />
            </div>
            <span className="font-bold text-xl text-white">OnboardAI</span>
          </Link>

          {/* Main Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl font-bold mb-4 leading-tight">
                <span className="block">{leftTitleLine1}</span>
                <span className="block mt-2">{leftTitleLine2}</span>
              </h1>
              <p className="text-xl text-blue-100">
                {leftSubtitle}
              </p>
            </div>

            {/* Feature Cards */}
            <div className="space-y-4 mt-12">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 transition-all hover:bg-white/15"
                >
                  <div className="shrink-0 h-12 w-12 rounded-lg bg-white/20 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    <p className="text-sm text-blue-100">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-20 right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-20 left-20 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />
      </div>

      {/* Right Side - Content Section */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background relative overflow-hidden">
        {/* Subtle background decorations */}
        <div className="absolute top-0 right-0 h-96 w-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 h-96 w-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-full max-w-md space-y-8 relative z-10">
          {/* Back Button */}
          {showBackButton && (
            <Link 
              to="/" 
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
              Back to home
            </Link>
          )}

          {/* Header */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-4 lg:hidden">
              <BotMessageSquare className="h-8 w-8 text-primary" />
              <span className="font-bold text-2xl">OnboardAI</span>
            </div>
            <h2 className="text-4xl font-bold tracking-tight">{title}</h2>
            <p className="text-lg text-muted-foreground">{subtitle}</p>
          </div>

          {/* Content */}
          {children}
        </div>
      </div>
    </div>
  );
}