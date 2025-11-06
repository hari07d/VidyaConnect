import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import type { SevaItem, SevaType, SevaGroup } from "@shared/schema";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocation } from "wouter";
import { Edit, Trash2 } from "lucide-react";

const sevaItemSchema = z.object({
  name: z.string().min(1, "Name is required"),
  groupId: z.string().min(1, "Seva Group is required"),
  sevaType: z.string().min(1, "Seva type is required"),
  amount: z.string().min(1, "Amount is required"),
  sevaTime: z.string().min(1, "Seva time is required"),
  instructions: z.string().optional(),
  sevaTypeId: z.string().min(1, "Seva Type is required")
});

type SevaItemFormData = z.infer<typeof sevaItemSchema>;

export default function SevaItemsManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<SevaItem | null>(null);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();

  const { data: sevaItems = [], refetch } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });
  
  const { data: sevaTypes = [] } = useQuery<SevaType[]>({
    queryKey: ["/api/seva-types"],
  });

  const { data: sevaGroups = [] } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  // Filter seva types to get only daily_pooja category (these are managed in Seva Group admin page)
  const dailyPoojaSevaTypes = sevaTypes.filter(st => st.category === "daily_pooja");

  const form = useForm<SevaItemFormData>({
    resolver: zodResolver(sevaItemSchema),
    defaultValues: {
      name: "",
      groupId: "",
      sevaType: "",
      amount: "",
      sevaTime: "",
      instructions: "",
      sevaTypeId: ""
    },
  });
  
  const editForm = useForm<SevaItemFormData>({
    resolver: zodResolver(sevaItemSchema),
    defaultValues: {
      name: "",
      groupId: "",
      sevaType: "",
      amount: "",
      sevaTime: "",
      instructions: "",
      sevaTypeId: ""
    },
  });

  async function onSubmit(values: SevaItemFormData) {
    try {
      setIsSubmitting(true);

      const response = await fetch("/api/admin/seva-items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          groupId: parseInt(values.groupId),
          sevaTypeId: parseInt(values.sevaTypeId)
        }),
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
        throw new Error(data.message || "Failed to create seva item");
      }

      // Success handling
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-items"] });
      setIsAddOpen(false);
      form.reset();

      toast({
        title: "Success",
        description: "Seva item created successfully",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create seva item",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  function handleEdit(item: SevaItem) {
    setSelectedItem(item);
    editForm.reset({
      name: item.name,
      groupId: item.groupId?.toString() || "",
      sevaType: item.sevaType,
      amount: item.amount.toString(),
      sevaTime: item.sevaTime,
      instructions: item.instructions || "",
      sevaTypeId: item.sevaTypeId?.toString() || ""
    });
    setIsEditOpen(true);
  }
  
  function handleDelete(item: SevaItem) {
    setSelectedItem(item);
    setIsDeleteOpen(true);
  }
  
  async function onEditSubmit(values: SevaItemFormData) {
    if (!selectedItem) return;
    
    try {
      setIsSubmitting(true);
      
      const response = await fetch(`/api/admin/seva-items/${selectedItem.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          groupId: parseInt(values.groupId),
          sevaTypeId: parseInt(values.sevaTypeId)
        }),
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
        throw new Error(data.message || "Failed to update seva item");
      }
      
      // Success handling
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-items"] });
      setIsEditOpen(false);
      setSelectedItem(null);
      
      toast({
        title: "Success",
        description: "Seva item updated successfully",
      });
    } catch (error) {
      console.error("Edit form submission error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update seva item",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  async function confirmDelete() {
    if (!selectedItem) return;
    
    try {
      setIsSubmitting(true);
      
      const response = await fetch(`/api/admin/seva-items/${selectedItem.id}`, {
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
        throw new Error(errorData.message || "Failed to delete seva item");
      }
      
      // Success handling
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-items"] });
      setIsDeleteOpen(false);
      setSelectedItem(null);
      
      toast({
        title: "Success",
        description: "Seva item deleted successfully",
      });
    } catch (error) {
      console.error("Delete error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete seva item",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  // Get the name of the seva type for an item
  const getSevaTypeName = (sevaTypeId: number) => {
    const sevaType = sevaTypes.find(st => st.id === sevaTypeId);
    return sevaType ? sevaType.name : 'Unknown Seva Type';
  };

  // Get the name of the seva group for an item (from daily_pooja seva types)
  const getSevaGroupName = (groupId: number) => {
    const sevaType = dailyPoojaSevaTypes.find(st => st.id === groupId);
    return sevaType ? sevaType.name : 'Unknown Group';
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Seva Items</h2>
        <Button onClick={() => setIsAddOpen(true)}>Add New Item</Button>
      </div>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Seva Item</DialogTitle>
            <DialogDescription>
              Create a new seva item here.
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
                      <Input placeholder="Enter item name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="groupId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seva Group</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a seva group" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {dailyPoojaSevaTypes.map((sevaType) => (
                          <SelectItem key={sevaType.id} value={sevaType.id.toString()}>
                            {sevaType.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sevaTypeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seva Types</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a seva type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {sevaTypes.map((sevaType) => (
                          <SelectItem key={sevaType.id} value={sevaType.id.toString()}>
                            {sevaType.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sevaType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seva Type</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter seva type" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter amount" type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sevaTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seva Time</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter seva time (e.g., Morning, Evening)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="instructions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Instructions (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter instructions" {...field} />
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
                {isSubmitting ? "Creating..." : "Create Item"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>All Seva Items</CardTitle>
          <CardDescription>
            Manage all seva items and their details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Seva Group</TableHead>
                <TableHead>Seva Type</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Time</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sevaItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{getSevaGroupName(item.groupId || 0)}</TableCell>
                  <TableCell>{getSevaTypeName(item.sevaTypeId || 0)}</TableCell>
                  <TableCell>{item.sevaType}</TableCell>
                  <TableCell>₹{item.amount}</TableCell>
                  <TableCell>{item.sevaTime}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleEdit(item)}
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(item)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Seva Item</DialogTitle>
            <DialogDescription>
              Update the details of this seva item.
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
                      <Input placeholder="Enter item name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="groupId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seva Group</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a seva group" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {dailyPoojaSevaTypes.map((sevaType) => (
                          <SelectItem key={sevaType.id} value={sevaType.id.toString()}>
                            {sevaType.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="sevaTypeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seva Types</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a seva type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {sevaTypes.map((sevaType) => (
                          <SelectItem key={sevaType.id} value={sevaType.id.toString()}>
                            {sevaType.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="sevaType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seva Type</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter seva type" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter amount" type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="sevaTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seva Time</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter seva time (e.g., Morning, Evening)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="instructions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Instructions (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter instructions" {...field} />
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
                  {isSubmitting ? "Updating..." : "Update Item"}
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
              seva item "{selectedItem?.name}" and remove it from our servers.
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
    </div>
  );
}