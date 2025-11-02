// src/pages/auth/AdminLoginPage.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { adminLoginSchema, loginAdmin, type AdminLoginData } from '@/services/auth.service';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from "sonner"; 
import { Lock, Mail } from 'lucide-react';
import { AuthLayout } from '@/components/layouts/AuthLayout';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { setToken } = useAuthStore();

  const form = useForm<AdminLoginData>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: AdminLoginData) => {
    try {
      const response = await loginAdmin(data);
      setToken(response.access_token, 'admin');
      toast.success("Login Successful", {
        description: "Redirecting to your dashboard...",
      });
      navigate('/admin/dashboard');
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'An unexpected error occurred.';
      toast.error("Login Failed", {
        description: errorMessage,
      });
    }
  };

  return (
    <AuthLayout
      title="Admin Sign In"
      subtitle="Enter your credentials to access the admin dashboard"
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
                        placeholder="admin@onboardai.com" 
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
                      Forgot password?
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
              className="w-full h-12 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-base font-medium shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all" 
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing In...
                </span>
              ) : (
                'Sign In to Dashboard'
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
    {/* ADD THIS NEW BLOCK */}
    <p className="text-sm text-muted-foreground">
      Don't have an admin account?{' '}
      <Link to="/auth/admin/register" className="text-primary hover:underline font-medium">
        Sign Up
      </Link>
    </p>

    <p className="text-sm text-muted-foreground">
      Looking for employee access?{' '}
      <Link to="/auth/employee/login" className="text-primary hover:underline font-medium">
        Go to Employee Portal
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

export default AdminLoginPage;