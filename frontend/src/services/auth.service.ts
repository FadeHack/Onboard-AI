// src/services/auth.service.ts
import api from '@/lib/api';
import { z } from 'zod';

// --- ADMIN SCHEMAS & FUNCTIONS ---

export const adminLoginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(1, { message: 'Password is required' }),
});
export type AdminLoginData = z.infer<typeof adminLoginSchema>;

export const adminRegisterSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"], // path of error
});
export type AdminRegisterData = z.infer<typeof adminRegisterSchema>;

interface AuthTokenResponse {
  access_token: string;
  token_type: string;
}

export const loginAdmin = async (data: AdminLoginData): Promise<AuthTokenResponse> => {
  const formData = new URLSearchParams();
  formData.append('username', data.email);
  formData.append('password', data.password);
  const response = await api.post<AuthTokenResponse>('/auth/login', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  });
  return response.data;
};

export const registerAdmin = async (data: AdminRegisterData): Promise<any> => {
  // The signup endpoint expects a JSON body
  const response = await api.post('/auth/signup', {
      email: data.email,
      password: data.password
  });
  return response.data;
};

// --- EMPLOYEE SCHEMAS & FUNCTIONS ---

export const employeeLoginSchema = z.object({
    email: z.string().email({ message: 'Invalid email address' }),
    password: z.string().min(1, { message: 'Password is required' }),
});
export type EmployeeLoginData = z.infer<typeof employeeLoginSchema>;

export const loginEmployee = async (data: EmployeeLoginData): Promise<AuthTokenResponse> => {
    const formData = new URLSearchParams();
    formData.append('username', data.email);
    formData.append('password', data.password);
    const response = await api.post<AuthTokenResponse>('/employees/login', formData, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    return response.data;
};