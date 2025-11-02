// src/services/me.service.ts
import api from '@/lib/api';

// This interface defines the shape of a single task object
// returned by the GET /me/tasks endpoint.
export interface EmployeeTask {
  id: number;
  task_name: string;
  task_description: string | null;
  is_completed: boolean;
}

export const getMyTasks = async (): Promise<EmployeeTask[]> => {
  const response = await api.get<EmployeeTask[]>('/me/tasks');
  return response.data;
};