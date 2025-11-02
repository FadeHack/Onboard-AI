// src/services/employee.service.ts
import api from '@/lib/api';
import { z } from 'zod';

// Basic Workflow type for the dropdown
export interface Workflow {
  id: number;
  name: string;
}

// Type for the data we receive from the GET endpoint
export interface Employee {
  id: number;
  full_name: string;
  email: string;
  role?: string;
  start_date?: string; // Comes as a string from API
  manager_name?: string;
  manager_email?: string;
}

// --- A SINGLE, UNIFIED ZOD SCHEMA WITH CONDITIONAL VALIDATION ---
export const employeeSchema = z.object({
  // We add an 'isEditMode' flag to the schema to control validation logic
  isEditMode: z.boolean().default(false),

  full_name: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  role: z.string().optional(),
  start_date: z.date().optional(),
  manager_name: z.string().optional(),
  manager_email: z.string().email("Invalid manager email.").optional().or(z.literal('')),
  
  // Fields for creation remain optional at the base level
  password: z.string().optional(),
  workflow_id: z.number().optional(),
}).superRefine((data, ctx) => {
  // This function runs AFTER the initial field validations to add conditional rules.
  
  // If we are in CREATE mode, we must enforce rules for password and workflow_id.
  if (!data.isEditMode) {
    if (!data.password || data.password.length < 8) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Password must be at least 8 characters.",
        path: ["password"],
      });
    }
    if (!data.workflow_id) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a workflow.",
        path: ["workflow_id"],
      });
    }
  }
  // If we are in EDIT mode, this refine does nothing, effectively ignoring
  // the password and workflow_id fields for validation purposes.
});


// --- DERIVED TYPES ---

// The main type for the form's state, derived from the unified schema
export type EmployeeFormData = z.infer<typeof employeeSchema>;

// Type for the data sent when CREATING (makes password and workflow_id required)
export type EmployeeCreateData = Required<Pick<EmployeeFormData, 'password' | 'workflow_id'>> & Omit<EmployeeFormData, 'password' | 'workflow_id' | 'isEditMode'>;

// Type for the data sent when UPDATING (omits password, workflow_id, and isEditMode)
export type EmployeeUpdateData = Omit<EmployeeFormData, 'password' | 'workflow_id' | 'isEditMode'>;


// --- API Functions ---

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await api.get<Employee[]>('/employees/');
  return response.data;
};

export const getWorkflows = async (): Promise<Workflow[]> => {
  const response = await api.get<Workflow[]>('/workflows/');
  return response.data;
};

export const createEmployee = async (data: EmployeeCreateData): Promise<Employee> => {
  const response = await api.post<Employee>('/employees/', data);
  return response.data;
};

export const updateEmployee = async (id: number, data: EmployeeUpdateData): Promise<Employee> => {
  const response = await api.put<Employee>(`/employees/${id}`, data);
  return response.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  await api.delete(`/employees/${id}`);
};