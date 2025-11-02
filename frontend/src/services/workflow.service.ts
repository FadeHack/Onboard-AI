// src/services/workflow.service.ts
import api from '@/lib/api';
import { z } from 'zod';

// --- INTERFACES for data received from API ---
export interface Task {
  id: number;
  name: string;
  description?: string;
}

export interface Workflow {
  id: number;
  name: string;
  description?: string;
  is_active: boolean;
  tasks: Task[];
}

// --- ZOD SCHEMAS for form validation ---
export const workflowFormSchema = z.object({
  name: z.string().min(3, "Workflow name must be at least 3 characters."),
  description: z.string().optional(),
});
export type WorkflowFormData = z.infer<typeof workflowFormSchema>;

export const taskFormSchema = z.object({
  name: z.string().min(3, "Task name must be at least 3 characters."),
  description: z.string().optional(),
});
export type TaskFormData = z.infer<typeof taskFormSchema>;


// --- API FUNCTIONS ---

// WORKFLOWS
export const getWorkflows = async (): Promise<Workflow[]> => {
  const response = await api.get('/workflows/');
  return response.data;
};

export const getWorkflowById = async (id: number): Promise<Workflow> => {
  const response = await api.get(`/workflows/${id}`);
  return response.data;
};

export const createWorkflow = async (data: WorkflowFormData): Promise<Workflow> => {
  const response = await api.post('/workflows/', data);
  return response.data;
};

export const updateWorkflow = async (id: number, data: WorkflowFormData): Promise<Workflow> => {
  const response = await api.put(`/workflows/${id}`, data);
  return response.data;
};

export const deleteWorkflow = async (id: number): Promise<void> => {
  await api.delete(`/workflows/${id}`);
};

// TASKS
export const createTask = async (workflowId: number, data: TaskFormData): Promise<Task> => {
  const response = await api.post(`/workflows/${workflowId}/tasks/`, data);
  return response.data;
};

export const updateTask = async (taskId: number, data: TaskFormData): Promise<Task> => {
  const response = await api.put(`/tasks/${taskId}`, data);
  return response.data;
};

export const deleteTask = async (taskId: number): Promise<void> => {
  await api.delete(`/tasks/${taskId}`);
};