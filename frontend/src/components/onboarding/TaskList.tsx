// src/components/onboarding/TaskList.tsx
import { useEffect } from 'react';
import { useTaskStore } from '@/store/taskStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import { ListChecks, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const TaskItem = ({ task }: { task: import('@/services/me.service').EmployeeTask }) => (
  <div className={cn(
      "flex items-start space-x-3 p-3 rounded-lg border transition-all",
      task.is_completed 
        ? "bg-green-500/5 border-green-500/20" 
        : "bg-card border-border/50 hover:border-blue-500/30 hover:bg-blue-500/5"
    )}
  >
    <Checkbox
      checked={task.is_completed}
      disabled
      className={cn(
        "mt-0.5 h-4 w-4",
        task.is_completed && "data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
      )}
    />
    <div className="flex-1 min-w-0">
      <p className={cn(
          "font-medium text-sm leading-snug",
          task.is_completed && "line-through text-muted-foreground"
        )}
      >
        {task.task_name}
      </p>
      {task.task_description && (
        <p className={cn(
            "text-xs text-muted-foreground mt-1 leading-relaxed",
            task.is_completed && "line-through"
          )}
        >
          {task.task_description}
        </p>
      )}
    </div>
  </div>
);

const TaskListSkeleton = () => (
    <div className="space-y-3">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 w-full" />)}
    </div>
);

export const TaskList = () => {
  const { tasks, isLoading, fetchTasks } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);
  
  const completedTasks = tasks.filter(t => t.is_completed).length;
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Card className="h-full flex flex-col border-border/50 shadow-sm">
      <CardHeader className="border-b pb-4 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <ListChecks className="h-4 w-4 text-white" />
            </div>
            <CardTitle className="text-lg">Your Tasks</CardTitle>
          </div>
          {totalTasks > 0 && (
            <Badge variant="secondary" className="font-mono text-xs">
              {completedTasks}/{totalTasks}
            </Badge>
          )}
        </div>
        {totalTasks > 0 && (
          <div className="mt-3">
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        )}
      </CardHeader>
      
      <CardContent className="flex-1 overflow-y-auto pt-4 min-h-0">
        {isLoading ? (
          <TaskListSkeleton />
        ) : tasks.length > 0 ? (
          <div className="space-y-2">
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center py-8">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-600/10 to-emerald-600/10 flex items-center justify-center mb-3">
              <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="font-semibold mb-1">All Done!</h3>
            <p className="text-xs text-muted-foreground">No pending tasks</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};