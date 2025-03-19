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
import { Plus, Pencil, Trash2, Upload } from "lucide-react";
import * as z from 'zod'; //Import Zod
import { insertSevaGroupSchema } from "@shared/schema"; //Import the schema


export default function SevaGroupsManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<SevaGroup | null>(null);
  const { toast } = useToast();

  const { data: sevaGroups = [] } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  const createMutation = useMutation({
    mutationFn: async (values: InsertSevaGroup) => {
      return apiRequest("/api/seva-groups", {
        method: "POST",
        body: values,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsAddOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Seva group created successfully",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, values }: { id: number; values: InsertSevaGroup }) => {
      return apiRequest(`/api/seva-groups/${id}`, {
        method: "PATCH",
        body: values,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setSelectedGroup(null);
      setIsAddOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Seva group updated successfully",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest(`/api/seva-groups/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      toast({
        title: "Success",
        description: "Seva group deleted successfully",
      });
    },
  });

  const form = useForm<z.infer<typeof insertSevaGroupSchema>>({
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
        images: Array.isArray(values.images) ? values.images : []
      };

      if (selectedGroup) {
        await updateMutation.mutateAsync({ id: selectedGroup.id, values: formData });
      } else {
        await createMutation.mutateAsync(formData);
      }
      
      form.reset();
      setIsAddOpen(false);
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: "Error",
        description: "Failed to save seva category",
        variant: "destructive"
      });
    }
  };

  const handleEdit = (group: SevaGroup) => {
    setSelectedGroup(group);
    form.reset({
      name: group.name,
      description: group.description,
      images: group.images,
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
              <Plus className="h-4 w-4 mr-2" />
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
                      <FormLabel>Images</FormLabel>
                      <FormControl>
                        <Input 
                          type="text" 
                          placeholder="Enter image URL"
                          onChange={(e) => field.onChange([e.target.value])}
                          value={Array.isArray(field.value) ? field.value[0] || '' : ''}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full">
                  {selectedGroup ? 'Update' : 'Create'} Seva Category
                </Button>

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
                      <FormLabel>Images</FormLabel>
                      <FormControl>
                        <Input 
                          type="file" 
                          accept="image/*"
                          multiple
                          onChange={(e) => {
                            const files = Array.from(e.target.files || []);
                            const fileUrls = files.map(file => URL.createObjectURL(file));
                            field.onChange(fileUrls);
                          }} 
                        />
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
                      <FormLabel>Images</FormLabel>
                      <FormControl>
                        <div className="space-y-2">
                          <Input
                            type="url"
                            placeholder="Enter image URL"
                            value={field.value[0] || ''}
                            onChange={(e) => field.onChange([e.target.value])}
                          />
                          {field.value[0] && (
                            <div className="border rounded p-2">
                              <img
                                src={field.value[0]}
                                alt="Preview"
                                className="h-20 w-20 object-cover rounded"
                              />
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsAddOpen(false);
                      setSelectedGroup(null);
                      form.reset();
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    {selectedGroup ? 'Update' : 'Create'} Category
                  </Button>
                </div>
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