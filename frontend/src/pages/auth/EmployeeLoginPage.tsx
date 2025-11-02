// src/pages/auth/EmployeeLoginPage.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { 
  employeeLoginSchema, 
  loginEmployee, 
  type EmployeeLoginData 
} from '@/services/auth.service';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from "sonner"; 
import { Lock, Mail } from 'lucide-react';
import { AuthLayout } from '@/components/layouts/AuthLayout';

const EmployeeLoginPage = () => {
  const navigate = useNavigate();
  const { setToken } = useAuthStore();

  const form = useForm<EmployeeLoginData>({
    resolver: zodResolver(employeeLoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: EmployeeLoginData) => {
    try {
      const response = await loginEmployee(data);
      setToken(response.access_token, 'employee');
      toast.success("Login Successful", {
        description: "Welcome! Redirecting to your onboarding portal...",
      });
      navigate('/onboarding');
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Invalid credentials. Please try again.';
      toast.error("Login Failed", {
        description: errorMessage,
      });
    }
  };

  return (
    <AuthLayout
      title="Employee Portal"
      subtitle="Sign in to continue your onboarding journey"
    >
      {/* Form */}
      <div className="space-y-6 mt-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">Email Address</FormLabel>
                  <FormControl>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input 
                        placeholder="you@company.com" 
                        className="pl-10 h-12 border-border/50 focus:border-primary transition-colors"
                        {...field} 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel className="text-sm font-medium">Password</FormLabel>
                    <a href="#" className="text-xs text-primary hover:underline">
                      Need help?
                    </a>
                  </div>
                  <FormControl>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input 
                        type="password" 
                        placeholder="••••••••" 
                        className="pl-10 h-12 border-border/50 focus:border-primary transition-colors"
                        {...field} 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-base font-medium shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all" 
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing In...
                </span>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>
        </Form>
      </div>

      {/* Divider */}
      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border/50"></div>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            or
          </span>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center space-y-4">
        <p className="text-sm text-muted-foreground">
          Are you an administrator?{' '}
          <Link to="/auth/admin/login" className="text-primary hover:underline font-medium">
            Go to Admin Portal
          </Link>
        </p>
        <p className="text-xs text-muted-foreground">
          By signing in, you agree to our{' '}
          <a href="#" className="underline hover:text-foreground">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="underline hover:text-foreground">Privacy Policy</a>
        </p>
      </div>
    </AuthLayout>
  );
};

export default EmployeeLoginPage;