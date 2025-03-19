import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { SevaGroup, InsertSevaGroup } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Pencil, Trash2 } from "lucide-react";
import { insertSevaGroupSchema } from "@shared/schema";

export default function SevaGroupsManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<SevaGroup | null>(null);
  const { toast } = useToast();

  const { data: sevaGroups = [] } = useQuery<SevaGroup[]>({
    queryKey: ["/api/admin/seva-groups"],
  });

  const handleApiError = async (response: Response) => {
    if (!response.ok) {
      // Try to get error message from JSON response
      try {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to process request');
      } catch (e) {
        // If JSON parsing fails, use text content
        const errorText = await response.text();
        throw new Error(errorText.includes('<!DOCTYPE') 
          ? 'Server error - please check your login status'
          : errorText || 'Failed to process request');
      }
    }
    return response.json();
  };

  const createMutation = useMutation({
    mutationFn: async (values: InsertSevaGroup) => {
      const response = await apiRequest("POST", "/api/admin/seva-groups", values);
      return handleApiError(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      setIsAddOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Seva category created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to create seva category",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, values }: { id: number; values: InsertSevaGroup }) => {
      const response = await apiRequest("PATCH", `/api/admin/seva-groups/${id}`, values);
      return handleApiError(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      setSelectedGroup(null);
      setIsAddOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Seva category updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to update seva category",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("DELETE", `/api/admin/seva-groups/${id}`);
      return handleApiError(response);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      toast({
        title: "Success",
        description: "Seva category deleted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to delete seva category",
      });
    },
  });

  const form = useForm<InsertSevaGroup>({
    resolver: zodResolver(insertSevaGroupSchema),
    defaultValues: {
      name: "",
      description: "",
      images: [],
    },
  });

  const onSubmit = async (values: InsertSevaGroup) => {
    try {
      const formData = {
        name: values.name,
        description: values.description,
        images: Array.isArray(values.images) ? values.images : values.images ? [values.images] : []
      };

      if (selectedGroup) {
        await updateMutation.mutateAsync({ id: selectedGroup.id, values: formData });
      } else {
        await createMutation.mutateAsync(formData);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const handleEdit = (group: SevaGroup) => {
    setSelectedGroup(group);
    form.reset({
      name: group.name,
      description: group.description,
      images: group.images || [],
    });
    setIsAddOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Seva Categories Management</h1>
        <Dialog open={isAddOpen} onOpenChange={(open) => {
          if (!open) {
            setSelectedGroup(null);
            form.reset();
          }
          setIsAddOpen(open);
        }}>
          <DialogTrigger asChild>
            <Button>
              Add Seva Category
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedGroup ? 'Edit' : 'Add New'} Seva Category</DialogTitle>
              <DialogDescription>
                Fill in the details to {selectedGroup ? 'update' : 'add'} a seva category.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter category name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter category description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="images"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image URL</FormLabel>
                      <FormControl>
                        <Input 
                          type="url"
                          placeholder="Enter image URL"
                          onChange={(e) => field.onChange([e.target.value])}
                          value={Array.isArray(field.value) ? field.value[0] || '' : ''}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  className="w-full mt-4"
                  disabled={createMutation.isPending || updateMutation.isPending}
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    "Saving..."
                  ) : (
                    selectedGroup ? 'Update' : 'Create'
                  )} Seva Category
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Seva Categories</CardTitle>
          <CardDescription>
            Manage all seva categories and their details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Image</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sevaGroups.map((group) => (
                <TableRow key={group.id}>
                  <TableCell className="font-medium">{group.name}</TableCell>
                  <TableCell>{group.description}</TableCell>
                  <TableCell>
                    {Array.isArray(group.images) && group.images[0] && (
                      <img
                        src={group.images[0]}
                        alt={group.name}
                        className="h-10 w-10 object-cover rounded"
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(group)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Seva Category</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete "{group.name}"? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => deleteMutation.mutate(group.id)}
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}