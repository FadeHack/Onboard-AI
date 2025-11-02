// src/pages/admin/WorkflowDetailPage.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  getWorkflowById, 
  deleteWorkflow, 
  createTask, 
  updateWorkflow,
  updateTask,
  deleteTask,
  type Workflow, 
  type Task, 
  type TaskFormData,
  type WorkflowFormData
} from '@/services/workflow.service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { WorkflowForm } from '@/components/workflows/WorkflowForm';
import { TaskForm } from '@/components/workflows/TaskForm';
import { ArrowLeft, PlusCircle, Trash2, Edit, ListChecks, GripVertical } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const WorkflowDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isEditWorkflowFormOpen, setIsEditWorkflowFormOpen] = useState(false);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

  const fetchWorkflow = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const data = await getWorkflowById(Number(id));
      setWorkflow(data);
    } catch (error) {
      toast.error("Failed to fetch workflow details.");
      navigate('/admin/workflows');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflow();
  }, [id]);

  const handleUpdateWorkflowSubmit = async (data: WorkflowFormData) => {
    if (!id) return;
    setIsSubmitting(true);
    try {
      await updateWorkflow(Number(id), data);
      toast.success("Workflow updated successfully.");
      setIsEditWorkflowFormOpen(false);
      fetchWorkflow();
    } catch (error) {
      toast.error("Failed to update workflow.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteWorkflow = async () => {
    if (!id) return;
    try {
      await deleteWorkflow(Number(id));
      toast.success("Workflow deleted successfully.");
      navigate('/admin/workflows');
    } catch (error) {
      toast.error("Failed to delete workflow.");
    }
  };

  const handleOpenTaskForm = (task: Task | null) => {
    setSelectedTask(task);
    setIsTaskFormOpen(true);
  };

  const handleTaskSubmit = async (data: TaskFormData) => {
    if (!id) return;
    setIsSubmitting(true);
    try {
      if (selectedTask) {
        await updateTask(selectedTask.id, data);
        toast.success("Task updated successfully.");
      } else {
        await createTask(Number(id), data);
        toast.success("Task added successfully.");
      }
      setIsTaskFormOpen(false);
      fetchWorkflow();
    } catch (error) {
      toast.error(selectedTask ? "Failed to update task." : "Failed to add task.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTask = async () => {
    if (!taskToDelete) return;
    try {
      await deleteTask(taskToDelete);
      toast.success("Task deleted successfully.");
      setTaskToDelete(null);
      fetchWorkflow();
    } catch (error) {
      toast.error("Failed to delete task.");
    }
  };
  
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-96" />
          <Skeleton className="h-4 w-full max-w-2xl" />
        </div>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!workflow) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="space-y-4">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/admin/workflows')} 
          className="gap-2 -ml-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Workflows
        </Button>

        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl font-bold tracking-tight">{workflow.name}</h1>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setIsEditWorkflowFormOpen(true)} 
                className="h-9 w-9"
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Badge variant="secondary" className="gap-1">
                <ListChecks className="h-3 w-3" />
                {workflow.tasks.length} {workflow.tasks.length === 1 ? 'task' : 'tasks'}
              </Badge>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              {workflow.description || 'No description provided.'}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Button 
              variant="destructive" 
              onClick={() => setDeleteDialogOpen(true)}
              className="gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Delete Workflow
            </Button>
            <Button onClick={() => handleOpenTaskForm(null)} className="gap-2">
              <PlusCircle className="h-4 w-4" />
              Add Task
            </Button>
          </div>
        </div>
      </div>

      {/* Tasks Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Workflow Tasks</CardTitle>
              <CardDescription className="mt-1">
                The sequence of tasks to be completed in this workflow
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {workflow.tasks.length > 0 ? (
            <div className="space-y-2">
              {workflow.tasks.map((task, index) => (
                <div 
                  key={task.id} 
                  className={cn(
                    "group flex items-start gap-3 p-4 rounded-lg border bg-card transition-all hover:bg-accent hover:border-border",
                    "relative"
                  )}
                >
                  {/* Drag Handle (visual only for now) */}
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col items-center gap-1">
                      <GripVertical className="h-5 w-5 text-muted-foreground/50" />
                      <Badge variant="outline" className="h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs">
                        {index + 1}
                      </Badge>
                    </div>
                  </div>

                  {/* Task Content */}
                  <div className="flex-1 min-w-0 pt-1">
                    <p className="font-semibold text-base">{task.name}</p>
                    {task.description && (
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {task.description}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenTaskForm(task)}
                      className="h-8 w-8 text-muted-foreground hover:text-primary"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => setTaskToDelete(task.id)}
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed rounded-lg">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
                <ListChecks className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No Tasks Yet</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Click "Add Task" to start building out this workflow
              </p>
              <Button onClick={() => handleOpenTaskForm(null)} className="gap-2">
                <PlusCircle className="h-4 w-4" />
                Add Your First Task
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Workflow Dialog */}
      <Dialog open={isEditWorkflowFormOpen} onOpenChange={setIsEditWorkflowFormOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Workflow</DialogTitle>
            <DialogDescription>
              Update the name and description for this workflow template.
            </DialogDescription>
          </DialogHeader>
          <WorkflowForm
            onSubmit={handleUpdateWorkflowSubmit}
            isSubmitting={isSubmitting}
            onCancel={() => setIsEditWorkflowFormOpen(false)}
            defaultValues={{ name: workflow.name, description: workflow.description || '' }}
            submitButtonText="Save Changes"
          />
        </DialogContent>
      </Dialog>

      {/* Task Dialog */}
      <Dialog open={isTaskFormOpen} onOpenChange={setIsTaskFormOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {selectedTask ? 'Edit Task' : `Add Task to "${workflow.name}"`}
            </DialogTitle>
            <DialogDescription>
              {selectedTask 
                ? 'Update the task details below.' 
                : 'Create a new task for this workflow template.'
              }
            </DialogDescription>
          </DialogHeader>
          <TaskForm
            onSubmit={handleTaskSubmit}
            isSubmitting={isSubmitting}
            onCancel={() => setIsTaskFormOpen(false)}
            defaultValues={selectedTask ? { name: selectedTask.name, description: selectedTask.description || '' } : undefined}
            submitButtonText={selectedTask ? 'Save Changes' : 'Add Task'}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Workflow Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Workflow</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{workflow.name}" and all its tasks? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteWorkflow} className="bg-destructive hover:bg-destructive/90">
              Delete Workflow
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Task Confirmation */}
      <AlertDialog open={!!taskToDelete} onOpenChange={() => setTaskToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove this task from the workflow? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteTask} className="bg-destructive hover:bg-destructive/90">
              Delete Task
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default WorkflowDetailPage;