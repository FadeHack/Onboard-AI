// src/pages/admin/EmployeesPage.tsx
import { useEffect, useState, useMemo } from 'react';
import { 
  getEmployees, 
  createEmployee, 
  updateEmployee, 
  deleteEmployee, 
  type Employee, 
  type EmployeeFormData, 
  type EmployeeCreateData,
  type EmployeeUpdateData 
} from '@/services/employee.service';
import { DataTable } from '@/components/employees/data-table';
import { createColumns } from '@/components/employees/columns';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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
import { Skeleton } from '@/components/ui/skeleton';
import { EmployeeForm } from '@/components/employees/EmployeeForm';
import { PlusCircle, Users } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

const EmployeesPage = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);

  const fetchEmployees = async () => {
    setIsLoading(true);
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (error) {
      toast.error("Failed to fetch employees.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleCreate = () => {
    setSelectedEmployee(null);
    setIsFormOpen(true);
  };

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (employee: Employee) => {
    setEmployeeToDelete(employee);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!employeeToDelete) return;
    
    try {
      await deleteEmployee(employeeToDelete.id);
      toast.success("Employee deleted successfully.");
      setDeleteDialogOpen(false);
      setEmployeeToDelete(null);
      fetchEmployees();
    } catch (error) {
      toast.error("Failed to delete employee.");
    }
  };

  const handleFormSubmit = async (data: EmployeeFormData) => {
    setIsSubmitting(true);
    const { isEditMode, ...formData } = data;

    const apiPayload = {
      ...formData,
      start_date: formData.start_date ? format(formData.start_date, 'yyyy-MM-dd') : undefined,
    };

    try {
      if (selectedEmployee) {
        const { password, workflow_id, ...updateData } = apiPayload;
        await updateEmployee(selectedEmployee.id, updateData as unknown as EmployeeUpdateData);
        toast.success("Employee updated successfully.");
      } else {
        if (!apiPayload.password || !apiPayload.workflow_id) {
          toast.error("Password and Workflow are required.");
          setIsSubmitting(false);
          return;
        }
        await createEmployee(apiPayload as unknown as EmployeeCreateData);
        toast.success("Employee created successfully.");
      }
      setIsFormOpen(false);
      await fetchEmployees();
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || "An error occurred.";
      toast.error(selectedEmployee ? "Failed to update employee" : "Failed to create employee", {
        description: Array.isArray(errorMessage) ? errorMessage.join(', ') : errorMessage
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const columns = useMemo(() => createColumns({ 
    onEdit: handleEdit, 
    onDelete: handleDeleteClick 
  }), []);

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

        {/* Table Skeleton */}
        <Card>
          <div className="p-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Employee Management</h1>
          <p className="text-muted-foreground">
            View, create, and manage your organization's employees.
          </p>
        </div>
        <Button onClick={handleCreate} className="gap-2">
          <PlusCircle className="h-4 w-4" />
          Add Employee
        </Button>
      </div>

      {/* Table Section */}
      {employees.length > 0 ? (
        <DataTable columns={columns} data={employees} />
      ) : (
        <Card className="border-dashed">
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Employees Yet</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-6">
              Get started by adding your first employee to the system.
            </p>
            <Button onClick={handleCreate} className="gap-2">
              <PlusCircle className="h-4 w-4" />
              Add Your First Employee
            </Button>
          </div>
        </Card>
      )}

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedEmployee ? 'Edit Employee' : 'Create New Employee'}
            </DialogTitle>
            <DialogDescription>
              {selectedEmployee 
                ? "Update the details for this employee." 
                : "Fill in the form below to add a new employee to the system."
              }
            </DialogDescription>
          </DialogHeader>
          <EmployeeForm
            employee={selectedEmployee}
            onSubmit={handleFormSubmit}
            isSubmitting={isSubmitting}
            onCancel={() => setIsFormOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Employee</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <span className="font-semibold">{employeeToDelete?.full_name}</span>? 
              This action cannot be undone and will remove all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setEmployeeToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete Employee
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default EmployeesPage;