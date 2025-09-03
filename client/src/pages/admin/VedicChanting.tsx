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
import { Plus, Edit2, Trash2, Calendar, Users, Clock, Heart, MoreHorizontal, Music } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const formSchema = insertSevaTypeSchema.omit({ id: true, createdAt: true, updatedAt: true });

const statusConfig = {
  available: { label: "Available", color: "bg-green-100 text-green-800", dotColor: "bg-green-500" },
  quota_full: { label: "Quota is Full", color: "bg-red-100 text-red-800", dotColor: "bg-red-500" },
  quota_not_released: { label: "Quota Not Released", color: "bg-gray-100 text-gray-800", dotColor: "bg-gray-500" },
  filling_fast: { label: "Filling Fast", color: "bg-yellow-100 text-yellow-800", dotColor: "bg-yellow-500" },
  not_available: { label: "Slot Not Available", color: "bg-blue-100 text-blue-800", dotColor: "bg-blue-500" }
};

export default function VedicChanting() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSevaType, setEditingSevaType] = useState<SevaType | null>(null);
  const { toast } = useToast();

  const form = useForm<InsertSevaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "vedic_chanting",
      price: 0,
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

  // Filter to show only Vedic Chanting Sevas
  const vedicChantingSevas = allSevaTypes.filter(seva => seva.category === "vedic_chanting");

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
        description: "Vedic Chanting Seva created successfully",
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
        description: "Vedic Chanting Seva updated successfully",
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
        description: "Vedic Chanting Seva deleted successfully",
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
    mutationFn: async ({ id, isActive }: { id: number; isActive: boolean }) => {
      const res = await apiRequest("PATCH", `/api/seva-types/${id}/toggle`, { isActive });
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

  const handleSubmit = (data: any) => {
    if (editingSevaType) {
      updateMutation.mutate({ id: editingSevaType.id, ...data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (sevaType: SevaType) => {
    setEditingSevaType(sevaType);
    form.reset({
      name: sevaType.name,
      description: sevaType.description || "",
      category: sevaType.category,
      price: sevaType.price,
      duration: sevaType.duration,
      requirements: sevaType.requirements || "",
      totalSlots: sevaType.totalSlots ?? 1,
      availableSlots: sevaType.availableSlots ?? 1,
      isActive: sevaType.isActive,
      status: sevaType.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this Vedic Chanting Seva?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleToggleStatus = (id: number, currentStatus: boolean) => {
    toggleStatusMutation.mutate({ id, isActive: !currentStatus });
  };

  const totalChantingSessions = vedicChantingSevas.reduce((sum, seva) => sum + ((seva.totalSlots ?? 0) - (seva.availableSlots ?? 0)), 0);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-orange-800">Vedic Chanting Sevas</h1>
          <p className="text-gray-600 mt-1">Manage Vedic chanting programs and spiritual recitations</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-orange-600 hover:bg-orange-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Vedic Chanting Seva
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingSevaType ? "Edit Vedic Chanting Seva" : "Add New Vedic Chanting Seva"}
              </DialogTitle>
              <DialogDescription>
                {editingSevaType 
                  ? "Update the details of this vedic chanting seva"
                  : "Create a new vedic chanting seva for spiritual recitations and mantra chanting"
                }
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel>Seva Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Gayatri Mantra Chanting, Vishnu Sahasranama" {...field} />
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
                        <FormLabel>Price per Session (₹)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="100" 
                            {...field}
                            onChange={e => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Chanting Duration</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., 30 minutes, 1 hour" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="totalSlots"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Total Sessions</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="108" 
                            {...field}
                            onChange={e => field.onChange(Number(e.target.value))}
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
                        <FormLabel>Available Sessions</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="90" 
                            {...field}
                            onChange={e => field.onChange(Number(e.target.value))}
                          />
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
                        <FormLabel>Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(statusConfig).map(([key, config]) => (
                              <SelectItem key={key} value={key}>
                                <div className="flex items-center gap-2">
                                  <div className={`w-2 h-2 rounded-full ${config.dotColor}`}></div>
                                  {config.label}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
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
                          placeholder="Describe the chanting program, mantras involved, and spiritual benefits..."
                          rows={3}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="requirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Participation Requirements (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Any requirements for participation, preparation needed, or materials to bring..."
                          rows={2}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <DialogFooter>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setIsDialogOpen(false);
                      setEditingSevaType(null);
                      form.reset();
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={createMutation.isPending || updateMutation.isPending}
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    {editingSevaType ? "Update Seva" : "Create Seva"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Chanting Programs</CardTitle>
            <Music className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{vedicChantingSevas.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Programs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {vedicChantingSevas.filter(seva => seva.isActive).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sessions Completed</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalChantingSessions}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contributions</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              ₹{vedicChantingSevas.reduce((sum, seva) => sum + (seva.price * ((seva.totalSlots ?? 0) - (seva.availableSlots ?? 0))), 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vedic Chanting Programs Grid */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-orange-800">
            Vedic Chanting Program Management
          </h3>
          <div className="text-sm text-gray-600">
            {vedicChantingSevas.length} {vedicChantingSevas.length === 1 ? 'program' : 'programs'} configured
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : vedicChantingSevas.length === 0 ? (
          <div className="text-center py-16">
            <div className="relative mx-auto w-20 h-20 mb-6">
              <div className="absolute inset-0 bg-orange-200 rounded-full opacity-20"></div>
              <div className="absolute inset-2 bg-orange-100 rounded-full flex items-center justify-center">
                <Music className="h-8 w-8 text-orange-500" />
              </div>
            </div>
            <h3 className="text-lg font-medium text-orange-800 mb-2">No Vedic Chanting Programs</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              Create your first vedic chanting program to get started with managing spiritual recitations and mantra sessions.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vedicChantingSevas.map((seva) => {
              const statusInfo = statusConfig[seva.status as keyof typeof statusConfig];
              return (
                <Card key={seva.id} className="h-full hover:shadow-lg transition-all duration-300 hover:border-orange-200 group">
                  <CardHeader className="p-6 pb-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                        <Music className="h-6 w-6 text-orange-600" />
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge variant={seva.isActive ? "default" : "secondary"} className="bg-orange-50 text-orange-700 border-orange-200">
                          {seva.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${statusInfo.dotColor}`}></div>
                          <Badge className={`text-xs ${statusInfo.color}`}>
                            {statusInfo.label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-lg font-semibold text-orange-800 group-hover:text-orange-700 transition-colors">
                      {seva.name}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{seva.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        <span className="font-semibold text-orange-600">₹{seva.price.toLocaleString()}/session</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {seva.description}
                      </p>
                    </div>
                    <div className="mb-4 text-xs text-gray-500">
                      <div className="flex justify-between">
                        <span>Available: {seva.availableSlots ?? 0}</span>
                        <span>Total: {seva.totalSlots ?? 0}</span>
                        <span>Completed: {(seva.totalSlots ?? 0) - (seva.availableSlots ?? 0)}</span>
                      </div>
                    </div>
                    {seva.requirements && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-800 mb-1">Requirements:</h4>
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {seva.requirements}
                        </p>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleEdit(seva)}
                        className="flex-1 bg-orange-600 hover:bg-orange-700 transition-colors"
                      >
                        <Edit2 className="mr-2 h-4 w-4" />
                        Edit Program
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="icon" className="border-orange-200 hover:bg-orange-50">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem 
                            onClick={() => handleToggleStatus(seva.id, seva.isActive)}
                          >
                            {seva.isActive ? "Deactivate" : "Activate"}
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
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}