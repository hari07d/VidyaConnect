import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSevaTypeSchema, type InsertSevaType, type SevaType } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit2, Trash2, Clock, Users, MoreHorizontal, Star } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const formSchema = insertSevaTypeSchema;

const statusConfig = {
  available: { label: "Available", color: "bg-green-100 text-green-800", dotColor: "bg-green-500" },
  quota_full: { label: "Quota is Full", color: "bg-red-100 text-red-800", dotColor: "bg-red-500" },
  quota_not_released: { label: "Quota Not Released", color: "bg-gray-100 text-gray-800", dotColor: "bg-gray-500" },
  filling_fast: { label: "Filling Fast", color: "bg-yellow-100 text-yellow-800", dotColor: "bg-yellow-500" },
  not_available: { label: "Slot Not Available", color: "bg-blue-100 text-blue-800", dotColor: "bg-blue-500" }
};

export default function DailyPoojaSeva() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSevaType, setEditingSevaType] = useState<SevaType | null>(null);
  const { toast } = useToast();

  const form = useForm<InsertSevaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "daily_pooja",
      price: "0",
      duration: "",
      requirements: "",
      totalSlots: 1,
      availableSlots: 1,
      isActive: true,
      status: "available"
    }
  });

  const { data: allSevaTypes = [], isLoading } = useQuery<SevaType[]>({
    queryKey: ["/api/seva-types"],
  });

  // Filter to show only Daily Pooja Sevas
  const dailyPoojaSevas = allSevaTypes.filter(seva => seva.category === "daily_pooja");

  const createMutation = useMutation({
    mutationFn: async (data: InsertSevaType) => {
      const res = await apiRequest("POST", "/api/seva-types", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      setIsDialogOpen(false);
      form.reset();
      toast({
        title: "Success",
        description: "Daily Pooja Seva created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & Partial<InsertSevaType>) => {
      const res = await apiRequest("PATCH", `/api/seva-types/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      setIsDialogOpen(false);
      setEditingSevaType(null);
      form.reset();
      toast({
        title: "Success",
        description: "Daily Pooja Seva updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/seva-types/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      toast({
        title: "Success",
        description: "Daily Pooja Seva deleted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const toggleStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const res = await apiRequest("PATCH", `/api/seva-types/${id}`, { status });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      toast({
        title: "Success",
        description: "Seva status updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertSevaType) => {
    if (editingSevaType) {
      updateMutation.mutate({ id: editingSevaType.id, ...data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (sevaType: SevaType) => {
    setEditingSevaType(sevaType);
    form.setValue("name", sevaType.name);
    form.setValue("description", sevaType.description);
    form.setValue("price", sevaType.price);
    form.setValue("duration", sevaType.duration);
    form.setValue("requirements", sevaType.requirements || "");
    form.setValue("benefits", sevaType.benefits || "");
    form.setValue("status", sevaType.status);
    form.setValue("totalSlots", sevaType.totalSlots || 1);
    form.setValue("availableSlots", sevaType.availableSlots || 1);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this Daily Pooja Seva?")) {
      deleteMutation.mutate(id);
    }
  };

  const resetForm = () => {
    form.reset({
      name: "",
      description: "",
      category: "daily_pooja",
      price: "0",
      duration: "",
      requirements: "",
      totalSlots: 1,
      availableSlots: 1,
      isActive: true,
      status: "available"
    });
    setEditingSevaType(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Clock className="h-8 w-8 text-green-600" />
            Daily Pooja Seva Management
          </h1>
          <p className="text-muted-foreground">
            Manage daily temple pooja sevas and rituals
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Daily Pooja Seva
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingSevaType ? "Edit Daily Pooja Seva" : "Create New Daily Pooja Seva"}
              </DialogTitle>
              <DialogDescription>
                {editingSevaType 
                  ? "Update the daily pooja seva details" 
                  : "Add a new daily pooja seva to the temple services"
                }
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Seva Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter seva name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Price (₹)</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter price" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter seva description"
                          className="min-h-[100px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Duration</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., 30 minutes" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Availability Status</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="available">Available</SelectItem>
                            <SelectItem value="quota_full">Quota is Full</SelectItem>
                            <SelectItem value="quota_not_released">Quota Not Released</SelectItem>
                            <SelectItem value="filling_fast">Filling Fast</SelectItem>
                            <SelectItem value="not_available">Slot Not Available</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="totalSlots"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Total Slots</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="Total slots available"
                            {...field}
                            value={field.value || 0}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="availableSlots"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Slots</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="Currently available slots"
                            {...field}
                            value={field.value || 0}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="requirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Requirements (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Any specific requirements for this seva"
                          className="min-h-[80px]"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="benefits"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Spiritual Benefits (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Spiritual benefits and significance"
                          className="min-h-[80px]"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                    {editingSevaType ? "Update Seva" : "Create Seva"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Daily Pooja Sevas</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dailyPoojaSevas.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sevas</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dailyPoojaSevas.filter(seva => seva.isActive).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Now</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dailyPoojaSevas.filter(seva => seva.status === "available").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Slots</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dailyPoojaSevas.reduce((sum, seva) => sum + (seva.totalSlots || 0), 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Daily Pooja Sevas Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Pooja Sevas</CardTitle>
          <CardDescription>
            Manage daily temple pooja sevas and their availability
          </CardDescription>
        </CardHeader>
        <CardContent>
          {dailyPoojaSevas.length === 0 ? (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Daily Pooja Sevas</h3>
              <p className="text-muted-foreground mb-4">
                Get started by creating your first daily pooja seva.
              </p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Daily Pooja Seva
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Slots</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dailyPoojaSevas.map((seva) => (
                  <TableRow key={seva.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{seva.name}</div>
                        <div className="text-sm text-muted-foreground line-clamp-2">
                          {seva.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>₹{seva.price}</TableCell>
                    <TableCell>{seva.duration}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${statusConfig[seva.status as keyof typeof statusConfig]?.dotColor || 'bg-gray-500'}`}></div>
                        <Badge className={statusConfig[seva.status as keyof typeof statusConfig]?.color || 'bg-gray-100 text-gray-800'}>
                          {statusConfig[seva.status as keyof typeof statusConfig]?.label || seva.status}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {seva.availableSlots || 0}/{seva.totalSlots || 0}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={seva.isActive ? "default" : "secondary"}>
                        {seva.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleEdit(seva)}>
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleDelete(seva.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}