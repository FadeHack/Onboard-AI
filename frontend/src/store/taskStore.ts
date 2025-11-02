// src/store/taskStore.ts
import { create } from 'zustand';
import { getMyTasks, type EmployeeTask } from '@/services/me.service';
import { toast } from 'sonner';


interface TaskState {
  tasks: EmployeeTask[];
  isLoading: boolean;
  fetchTasks: () => Promise<void>;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  isLoading: true,
  fetchTasks: async () => {
    set({ isLoading: true });
    try {
      const tasks = await getMyTasks();
      set({ tasks, isLoading: false });
    } catch (error) {
      console.error("Failed to fetch tasks", error);
      set({ isLoading: false, tasks: [] });
      toast.error("Could not load your tasks.");
    }
  },
}));