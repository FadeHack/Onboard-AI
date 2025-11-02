// src/pages/admin/WorkflowsPage.tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  getWorkflows, 
  createWorkflow, 
  type Workflow, 
  type WorkflowFormData 
} from '@/services/workflow.service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { WorkflowForm } from '@/components/workflows/WorkflowForm';
import { PlusCircle, ListChecks, ArrowRight, Workflow as WorkflowIcon, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const WorkflowsPage = () => {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchWorkflows = async () => {
    setIsLoading(true);
    try {
      const data = await getWorkflows();
      setWorkflows(data);
    } catch (error) {
      toast.error("Failed to fetch workflows.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  const handleCreateSubmit = async (data: WorkflowFormData) => {
    setIsSubmitting(true);
    try {
      await createWorkflow(data);
      toast.success("Workflow created successfully.");
      setIsCreateFormOpen(false);
      fetchWorkflows();
    } catch (error) {
      toast.error("Failed to create workflow.");
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-96" />
          </div>
          <Skeleton className="h-10 w-36" />
        </div>

        {/* Cards Skeleton */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-24" />
              </CardContent>
              <CardFooter>
                <Skeleton className="h-10 w-full" />
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Onboarding Workflows</h1>
          <p className="text-muted-foreground">
            Create and manage reusable templates of tasks for employee onboarding.
          </p>
        </div>
        <Button onClick={() => setIsCreateFormOpen(true)} className="gap-2">
          <PlusCircle className="h-4 w-4" />
          New Workflow
        </Button>
      </div>
      
      {workflows.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workflows.map((workflow, index) => (
            <Card 
              key={workflow.id} 
              className={cn(
                "group relative overflow-hidden transition-all hover:shadow-lg hover:border-primary/50",
                index === 0 && "border-primary/30"
              )}
            >
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-blue-500/10 to-cyan-500/10 transition-transform group-hover:scale-110" />
              
              <CardHeader className="relative">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="tracking-tight line-clamp-1">
                      {workflow.name}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 mt-1.5">
                      {workflow.description || 'No description provided.'}
                    </CardDescription>
                  </div>
                  {index === 0 && (
                    <Badge variant="secondary" className="gap-1 flex-shrink-0">
                      <Sparkles className="h-3 w-3" />
                      Latest
                    </Badge>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="relative">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <ListChecks className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="font-medium">
                      {workflow.tasks.length} {workflow.tasks.length === 1 ? 'task' : 'tasks'}
                    </span>
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="relative">
                <Button asChild variant="secondary" className="w-full group/button">
                  <Link to={`/admin/workflows/${workflow.id}`}>
                    Manage Workflow 
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
              <WorkflowIcon className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Workflows Yet</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-6">
              Get started by creating your first onboarding workflow template.
            </p>
            <Button onClick={() => setIsCreateFormOpen(true)} className="gap-2">
              <PlusCircle className="h-4 w-4" />
              Create Your First Workflow
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Create Dialog */}
      <Dialog open={isCreateFormOpen} onOpenChange={setIsCreateFormOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Workflow</DialogTitle>
            <DialogDescription>
              A workflow is a reusable template of tasks for a specific role or department.
            </DialogDescription>
          </DialogHeader>
          <WorkflowForm
            onSubmit={handleCreateSubmit}
            isSubmitting={isSubmitting}
            onCancel={() => setIsCreateFormOpen(false)}
            submitButtonText="Create Workflow"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default WorkflowsPage;