// src/services/dashboard.service.ts
import api from '@/lib/api';
import { type Employee } from './employee.service';
import { type Workflow } from './workflow.service';

export interface DashboardData {
  employees: Employee[];
  workflows: Workflow[];
}

export const getDashboardData = async (): Promise<DashboardData> => {
  // Use Promise.all to fetch data in parallel for efficiency
  const [employeesResponse, workflowsResponse] = await Promise.all([
    api.get<Employee[]>('/employees/'),
    api.get<Workflow[]>('/workflows/'),
  ]);

  return {
    employees: employeesResponse.data,
    workflows: workflowsResponse.data,
  };
};