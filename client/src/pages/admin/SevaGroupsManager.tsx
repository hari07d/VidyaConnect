import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import type { SevaGroup, SevaItem } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
} from "@/components/ui/alert-dialog";
import { useLocation } from "wouter";
import { Edit, Trash2, Power, PowerOff, Filter, Check, CheckSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const sevaGroupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required")
});

type SevaGroupFormData = z.infer<typeof sevaGroupSchema>;

export default function SevaGroupsManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<SevaGroup | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedGroups, setSelectedGroups] = useState<Set<number>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();

  // Local state to manage updates before server response
  const [localGroups, setLocalGroups] = useState<SevaGroup[]>([]);
  
  const { data: sevaGroups = [], refetch } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
    onSuccess: (data) => setLocalGroups(data),
  });

  const { data: sevaItems = [] } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });

  // Get dependent seva items for a group
  const getDependentItems = (groupId: number) => {
    return sevaItems.filter(item => item.groupId === groupId);
  };

  // Filter groups based on status
  const filteredGroups = sevaGroups.filter(group => {
    if (statusFilter === "all") return true;
    if (statusFilter === "enabled") return group.isEnabled;
    if (statusFilter === "disabled") return !group.isEnabled;
    return true;
  });

  const form = useForm<SevaGroupFormData>({
    resolver: zodResolver(sevaGroupSchema),
    defaultValues: {
      name: "",
      description: ""
    },
  });
  
  const editForm = useForm<SevaGroupFormData>({
    resolver: zodResolver(sevaGroupSchema),
    defaultValues: {
      name: "",
      description: ""
    },
  });

  async function onSubmit(values: SevaGroupFormData) {
    try {
      setIsSubmitting(true);

      // Include all required fields from the schema
      const createData = {
        name: values.name,
        description: values.description,
        images: [], // New groups start with empty images
        isEnabled: true // New groups are enabled by default
      };

      const response = await fetch("/api/admin/seva-groups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(createData),
        credentials: 'include'
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          toast({
            variant: "destructive",
            title: "Session Expired",
            description: "Please log in again to continue",
          });
          setLocation("/admin/login");
          return;
        }
        throw new Error(data.message || "Failed to create seva category");
      }

      // Success handling
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsAddOpen(false);
      form.reset();

      toast({
        title: "Success",
        description: "Seva category created successfully",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create seva category",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  function handleEdit(group: SevaGroup) {
    setSelectedGroup(group);
    editForm.reset({
      name: group.name,
      description: group.description
    });
    setIsEditOpen(true);
  }
  
  function handleDelete(group: SevaGroup) {
    setSelectedGroup(group);
    setIsDeleteOpen(true);
  }
  
  async function onEditSubmit(values: SevaGroupFormData) {
    if (!selectedGroup) return;
    
    try {
      setIsSubmitting(true);
      
      // Include all required fields from the schema
      const updateData = {
        name: values.name,
        description: values.description,
        images: selectedGroup.images || [], // Preserve existing images
        isEnabled: selectedGroup.isEnabled // Preserve existing status
      };
      
      const response = await fetch(`/api/admin/seva-groups/${selectedGroup.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        if (response.status === 401) {
          toast({
            variant: "destructive",
            title: "Session Expired",
            description: "Please log in again to continue",
          });
          setLocation("/admin/login");
          return;
        }
        throw new Error(data.message || "Failed to update seva category");
      }
      
      // Success handling
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsEditOpen(false);
      setSelectedGroup(null);
      
      toast({
        title: "Success",
        description: "Seva category updated successfully",
      });
    } catch (error) {
      console.error("Edit form submission error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update seva category",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  async function confirmDelete() {
    if (!selectedGroup) return;
    
    try {
      setIsSubmitting(true);
      
      const response = await fetch(`/api/admin/seva-groups/${selectedGroup.id}`, {
        method: "DELETE",
        credentials: 'include'
      });
      
      if (!response.ok) {
        if (response.status === 401) {
          toast({
            variant: "destructive",
            title: "Session Expired",
            description: "Please log in again to continue",
          });
          setLocation("/admin/login");
          return;
        }
        
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete seva category");
      }
      
      // Success handling
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsDeleteOpen(false);
      setSelectedGroup(null);
      
      toast({
        title: "Success",
        description: "Seva category deleted successfully",
      });
    } catch (error) {
      console.error("Delete error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete seva category",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  function handleToggleStatus(group: SevaGroup) {
    setSelectedGroup(group);
    setIsStatusDialogOpen(true);
  }
  
  async function toggleStatus(group: SevaGroup) {
    try {
      setIsSubmitting(true);
      
      console.log("Toggling status for group:", group);
      console.log("Current enabled status:", group.isEnabled);
      
      const response = await fetch(`/api/admin/seva-groups/${group.id}/toggle-status`, {
        method: "PATCH",
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      // Safe JSON parsing with enhanced error handling
      let responseData;
      let responseText = '';
      try {
        responseText = await response.text();
        console.log("Raw response text:", responseText);
        
        // Only try to parse as JSON if there's content and it looks like JSON
        if (responseText && responseText.trim() && 
            (responseText.trim().startsWith('{') || responseText.trim().startsWith('['))) {
          try {
            responseData = JSON.parse(responseText);
            console.log("Toggle status response:", responseData);
          } catch (jsonError) {
            console.warn("JSON parse failed, using text response instead");
            responseData = { message: responseText, success: response.ok };
          }
        } else {
          // Handle empty or non-JSON responses
          responseData = { message: responseText || 'No response content', success: response.ok };
        }
      } catch (fetchError) {
        console.error("Error getting response text:", fetchError);
        responseData = { message: "Failed to read server response", success: false };
      }
      
      if (!response.ok) {
        if (response.status === 401) {
          toast({
            variant: "destructive",
            title: "Session Expired",
            description: "Please log in again to continue",
          });
          setLocation("/admin/login");
          return;
        }
        
        throw new Error(responseData?.message || "Failed to update status");
      }
      
      // Success handling
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsStatusDialogOpen(false);
      
      // Force a clean refetch with a small delay
      setTimeout(() => {
        // Manually update our local state with the new status to ensure UI reflects changes
        setLocalGroups(prevGroups => prevGroups.map(g => 
          g.id === group.id ? { ...g, isEnabled: !g.isEnabled } : g
        ));
        refetch();
        queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      }, 300);
      
      toast({
        title: "Success",
        description: `Seva category ${group.isEnabled ? 'disabled' : 'enabled'} successfully`,
      });
    } catch (error) {
      console.error("Toggle status error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update status",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  // Handle selection of a group
  const handleSelectGroup = (groupId: number) => {
    setSelectedGroups(prev => {
      const newSet = new Set(prev);
      if (newSet.has(groupId)) {
        newSet.delete(groupId);
      } else {
        newSet.add(groupId);
      }
      return newSet;
    });
  };
  
  // Handle toggling all selections
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedGroups(new Set());
    } else {
      setSelectedGroups(new Set(filteredGroups.map(g => g.id)));
    }
    setSelectAll(!selectAll);
  };
  
  // Handle batch enable/disable
  const handleBatchToggle = async (enable: boolean) => {
    if (selectedGroups.size === 0) {
      toast({
        title: "No categories selected",
        description: "Please select at least one category to perform this action.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    let successCount = 0;
    let failureCount = 0;

    try {
      // Process each selected group
      for (const groupId of selectedGroups) {
        const group = sevaGroups.find(g => g.id === groupId);
        if (!group) continue;
        
        // Only process groups that need to be changed
        if (group.isEnabled !== enable) {
          const response = await fetch(`/api/admin/seva-groups/${groupId}/toggle-status`, {
            method: "PATCH",
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json'
            }
          });
          
          try {
            // Get response as text first to avoid JSON parse errors
            let responseText = '';
            try {
              responseText = await response.text();
              console.log(`Raw response for group ${groupId}:`, responseText);
            } catch (fetchError) {
              console.error(`Error getting response text for group ${groupId}:`, fetchError);
              throw new Error("Failed to read server response");
            }
            
            // Safely parse JSON if possible
            let parsedData: any = {};
            if (responseText && responseText.trim()) {
              if (responseText.trim().startsWith('{') || responseText.trim().startsWith('[')) {
                try {
                  parsedData = JSON.parse(responseText);
                  console.log(`Parsed response for group ${groupId}:`, parsedData);
                } catch (jsonError) {
                  console.warn(`JSON parse failed for group ${groupId}, using text response`);
                  parsedData = { message: responseText, success: response.ok };
                }
              } else {
                parsedData = { message: responseText, success: response.ok };
              }
            } else {
              // Handle empty response
              parsedData = { message: 'No content in response', success: response.ok };
            }
            
            if (response.ok) {
              successCount++;
              console.log(`Successfully toggled group ${groupId} to ${enable ? 'enabled' : 'disabled'}`);
              
              // Update our local record of this group's status
              setLocalGroups(prevGroups => prevGroups.map(g => 
                g.id === groupId ? { ...g, isEnabled: enable } : g
              ));
            } else {
              failureCount++;
              const errorMsg = parsedData?.message || `Server returned ${response.status}`;
              console.error(`Failed to toggle group ${groupId}: ${errorMsg}`);
            }
          } catch (error) {
            failureCount++;
            console.error(`Error processing response for group ${groupId}:`, error);
          }
        } else {
          // Skip groups already in the desired state
          successCount++;
        }
      }
      
      // Refresh data with delay to ensure updates are propagated
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      
      // Add a manual update to the UI for immediate feedback
      setLocalGroups(prevGroups => prevGroups.map(g => {
        if (selectedGroups.has(g.id) && g.isEnabled !== enable) {
          return { ...g, isEnabled: enable };
        }
        return g;
      }));
      
      // Force a second refresh after a delay
      setTimeout(() => {
        refetch();
      }, 500);
      
      // Reset selections
      setSelectedGroups(new Set());
      setSelectAll(false);
      
      // Notify user
      toast({
        title: failureCount > 0 ? "Partial success" : "Success",
        description: `${successCount} categories ${enable ? 'enabled' : 'disabled'} successfully${failureCount > 0 ? `, ${failureCount} failed` : ''}`,
        variant: failureCount > 0 ? "destructive" : "default",
      });
    } catch (error) {
      console.error("Batch toggle error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update categories",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Seva Categories</h2>
        <Button onClick={() => setIsAddOpen(true)}>Add New Category</Button>
      </div>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Seva Category</DialogTitle>
            <DialogDescription>
              Create a new seva category here.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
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
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating..." : "Create Category"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>All Seva Categories</CardTitle>
          <CardDescription>
            Manage all seva categories and their details.
          </CardDescription>
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-3">
            <div className="flex items-center gap-2">
              <Select 
                value={statusFilter} 
                onValueChange={setStatusFilter}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="enabled">Enabled Only</SelectItem>
                  <SelectItem value="disabled">Disabled Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => handleBatchToggle(true)}
                className="text-green-600"
                disabled={selectedGroups.size === 0 || isSubmitting}
              >
                <Power className="h-4 w-4 mr-2" />
                Enable Selected
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleBatchToggle(false)}
                className="text-amber-600"
                disabled={selectedGroups.size === 0 || isSubmitting}
              >
                <PowerOff className="h-4 w-4 mr-2" />
                Disable Selected
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">
                  <input 
                    type="checkbox" 
                    className="h-4 w-4 rounded border-gray-300"
                    checked={selectAll} 
                    onChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredGroups.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                    No categories found with the selected filter.
                  </TableCell>
                </TableRow>
              ) : (
                filteredGroups.map((group) => (
                  <TableRow key={group.id} className={!group.isEnabled ? "opacity-60" : ""}>
                    <TableCell>
                      <input 
                        type="checkbox" 
                        className="h-4 w-4 rounded border-gray-300"
                        checked={selectedGroups.has(group.id)} 
                        onChange={() => handleSelectGroup(group.id)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      {group.name}
                    </TableCell>
                    <TableCell>{group.description}</TableCell>
                    <TableCell>
                      <Badge variant={group.isEnabled ? "outline" : "secondary"} className={group.isEnabled ? "bg-green-50 text-green-700 hover:bg-green-50" : "bg-red-50 text-red-700 hover:bg-red-50"}>
                        {group.isEnabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleEdit(group)}
                                title="Edit"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Edit</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleToggleStatus(group)}
                                className={group.isEnabled ? "text-amber-500 hover:text-amber-700 hover:bg-amber-50" : "text-green-500 hover:text-green-700 hover:bg-green-50"}
                                title={group.isEnabled ? "Disable" : "Enable"}
                              >
                                {group.isEnabled ? <PowerOff className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{group.isEnabled ? "Disable" : "Enable"}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleDelete(group)}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Delete</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-4">
          <div className="text-sm text-muted-foreground">
            Showing {filteredGroups.length} of {sevaGroups.length} categories
          </div>
          {selectedGroups.size > 0 && (
            <div className="text-sm text-muted-foreground">
              {selectedGroups.size} {selectedGroups.size === 1 ? 'category' : 'categories'} selected
            </div>
          )}
        </CardFooter>
      </Card>
      
      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Seva Category</DialogTitle>
            <DialogDescription>
              Update the details of this seva category.
            </DialogDescription>
          </DialogHeader>
          <Form {...editForm}>
            <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="space-y-4">
              <FormField
                control={editForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter category name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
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
              <DialogFooter>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Updating..." : "Update Category"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the 
              seva category "{selectedGroup?.name}" and remove it from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={isSubmitting}
              className="bg-red-600 hover:bg-red-700 text-white focus:ring-red-600"
            >
              {isSubmitting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      {/* Status Toggle Confirmation Dialog */}
      <AlertDialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {selectedGroup?.isEnabled ? "Disable" : "Enable"} Category
            </AlertDialogTitle>
            <AlertDialogDescription>
              {selectedGroup?.isEnabled ? (
                <>
                  <p className="mb-2">
                    Are you sure you want to disable the "{selectedGroup?.name}" category? 
                    Disabled categories will not be available for new seva bookings.
                  </p>
                  
                  {selectedGroup && getDependentItems(selectedGroup.id).length > 0 && (
                    <div className="mt-4">
                      <p className="font-medium text-amber-600 mb-2">⚠️ This category has active seva items:</p>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        {getDependentItems(selectedGroup.id).map(item => (
                          <li key={item.id}>{item.name}</li>
                        ))}
                      </ul>
                      <p className="mt-2 text-sm text-muted-foreground">
                        These items will be hidden from booking pages if you disable this category.
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <p>
                  Are you sure you want to enable the "{selectedGroup?.name}" category? 
                  Enabled categories will be available for new seva bookings.
                </p>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => selectedGroup && toggleStatus(selectedGroup)}
              disabled={isSubmitting}
              className={selectedGroup?.isEnabled 
                ? "bg-amber-600 hover:bg-amber-700 text-white focus:ring-amber-600" 
                : "bg-green-600 hover:bg-green-700 text-white focus:ring-green-600"}
            >
              {isSubmitting 
                ? (selectedGroup?.isEnabled ? "Disabling..." : "Enabling...") 
                : (selectedGroup?.isEnabled ? "Disable" : "Enable")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}