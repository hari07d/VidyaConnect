import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Plus, Edit2, Trash2, Crown, BookOpen, Wheat, Clock } from "lucide-react";

// Types
interface SevaType {
  id: number;
  name: string;
  description: string;
  category: "special_occasion" | "vedic_chanting" | "annadana" | "daily_pooja";
  price: number;
  duration: string;
  isActive: boolean;
  requirements?: string;
  benefits?: string;
  status: "available" | "quota_full" | "quota_not_released" | "filling_fast" | "not_available";
  availableSlots?: number;
  totalSlots?: number;
  createdAt: string;
  updatedAt: string;
}

// Form schema
const sevaTypeSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  category: z.enum(["special_occasion", "vedic_chanting", "annadana", "daily_pooja"]),
  price: z.number().min(0, "Price must be positive"),
  duration: z.string().min(1, "Duration is required"),
  requirements: z.string().optional(),
  benefits: z.string().optional(),
  status: z.enum(["available", "quota_full", "quota_not_released", "filling_fast", "not_available"]),
  availableSlots: z.number().min(0).optional(),
  totalSlots: z.number().min(1).optional(),
});

type SevaTypeForm = z.infer<typeof sevaTypeSchema>;

const categoryIcons = {
  special_occasion: Crown,
  vedic_chanting: BookOpen,
  annadana: Wheat,
  daily_pooja: Clock,
};

const categoryLabels = {
  special_occasion: "Special Occasion Sevas",
  vedic_chanting: "Vedic Chanting Sevas",
  annadana: "Annadana Seva",
  daily_pooja: "Daily Pooja Seva",
};

const categoryColors = {
  special_occasion: "bg-purple-100 text-purple-800",
  vedic_chanting: "bg-blue-100 text-blue-800",
  annadana: "bg-orange-100 text-orange-800",
  daily_pooja: "bg-green-100 text-green-800",
};

const statusConfig = {
  available: {
    label: "Available",
    color: "bg-green-100 text-green-800 border-green-200",
    dotColor: "bg-green-500"
  },
  quota_full: {
    label: "Quota is Full",
    color: "bg-red-100 text-red-800 border-red-200",
    dotColor: "bg-red-500"
  },
  quota_not_released: {
    label: "Quota Not Released",
    color: "bg-blue-100 text-blue-800 border-blue-200",
    dotColor: "bg-blue-500"
  },
  filling_fast: {
    label: "Filling Fast",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    dotColor: "bg-yellow-500"
  },
  not_available: {
    label: "Slot Not Available",
    color: "bg-gray-100 text-gray-800 border-gray-200",
    dotColor: "bg-gray-500"
  }
};

export default function SevaTypesManager() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedSeva, setSelectedSeva] = useState<SevaType | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch seva types
  const { data: sevaTypes = [], isLoading } = useQuery<SevaType[]>({
    queryKey: ["/api/seva-types"],
  });

  // Filter seva types by category
  const filteredSevaTypes = sevaTypes.filter(seva => 
    categoryFilter === "all" || seva.category === categoryFilter
  );

  // Create form
  const createForm = useForm<SevaTypeForm>({
    resolver: zodResolver(sevaTypeSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "special_occasion",
      price: 0,
      duration: "",
      requirements: "",
      benefits: "",
      status: "available",
      availableSlots: 0,
      totalSlots: 0,
    },
  });

  // Edit form
  const editForm = useForm<SevaTypeForm>({
    resolver: zodResolver(sevaTypeSchema),
    defaultValues: {
      name: "",
      description: "",
      category: "special_occasion",
      price: 0,
      duration: "",
      requirements: "",
      benefits: "",
      status: "available",
      availableSlots: 0,
      totalSlots: 0,
    },
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: async (data: SevaTypeForm) => {
      const res = await apiRequest("POST", "/api/admin/seva-types", data);
      if (!res.ok) {
        const error = await res.text();
        throw new Error(error || "Failed to create seva type");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      toast({
        title: "Success",
        description: "Seva type created successfully",
      });
      setIsCreateOpen(false);
      createForm.reset();
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async (data: SevaTypeForm & { id: number }) => {
      const res = await apiRequest("PATCH", `/api/admin/seva-types/${data.id}`, data);
      if (!res.ok) {
        const error = await res.text();
        throw new Error(error || "Failed to update seva type");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      toast({
        title: "Success",
        description: "Seva type updated successfully",
      });
      setIsEditOpen(false);
      setSelectedSeva(null);
      editForm.reset();
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("DELETE", `/api/admin/seva-types/${id}`);
      if (!res.ok) {
        const error = await res.text();
        throw new Error(error || "Failed to delete seva type");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      toast({
        title: "Success",
        description: "Seva type deleted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    },
  });

  // Toggle active status
  const toggleActiveMutation = useMutation({
    mutationFn: async ({ id, isActive }: { id: number; isActive: boolean }) => {
      const res = await apiRequest("PATCH", `/api/admin/seva-types/${id}/toggle-active`, { isActive });
      if (!res.ok) {
        const error = await res.text();
        throw new Error(error || "Failed to toggle seva type status");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      toast({
        title: "Success",
        description: "Seva type status updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    },
  });

  const handleCreate = (data: SevaTypeForm) => {
    createMutation.mutate(data);
  };

  const handleEdit = (seva: SevaType) => {
    setSelectedSeva(seva);
    editForm.setValue("name", seva.name);
    editForm.setValue("description", seva.description);
    editForm.setValue("category", seva.category);
    editForm.setValue("price", seva.price);
    editForm.setValue("duration", seva.duration);
    editForm.setValue("requirements", seva.requirements || "");
    editForm.setValue("benefits", seva.benefits || "");
    editForm.setValue("status", seva.status);
    editForm.setValue("availableSlots", seva.availableSlots || 0);
    editForm.setValue("totalSlots", seva.totalSlots || 0);
    setIsEditOpen(true);
  };

  const handleUpdate = (data: SevaTypeForm) => {
    if (selectedSeva) {
      updateMutation.mutate({ ...data, id: selectedSeva.id });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this seva type?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleToggleActive = (id: number, isActive: boolean) => {
    toggleActiveMutation.mutate({ id, isActive });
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
          <h1 className="text-3xl font-bold">Seva Types Management</h1>
          <p className="text-muted-foreground">
            Manage Special Occasion Sevas, Vedic Chanting Sevas, Annadana Seva, and Daily Pooja Seva
          </p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Seva Type
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Seva Type</DialogTitle>
              <DialogDescription>
                Add a new seva type for temple services
              </DialogDescription>
            </DialogHeader>
            <Form {...createForm}>
              <form onSubmit={createForm.handleSubmit(handleCreate)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={createForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter seva name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createForm.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                          <select {...field} className="w-full p-2 border rounded-md">
                            <option value="special_occasion">Special Occasion Sevas</option>
                            <option value="vedic_chanting">Vedic Chanting Sevas</option>
                            <option value="annadana">Annadana Seva</option>
                            <option value="daily_pooja">Daily Pooja Seva</option>
                          </select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={createForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter seva description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={createForm.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Price (₹)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="0"
                            {...field}
                            onChange={(e) => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createForm.control}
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
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    control={createForm.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Availability Status</FormLabel>
                        <FormControl>
                          <select {...field} className="w-full p-2 border rounded-md">
                            <option value="available">Available</option>
                            <option value="quota_full">Quota is Full</option>
                            <option value="quota_not_released">Quota Not Released</option>
                            <option value="filling_fast">Filling Fast</option>
                            <option value="not_available">Slot Not Available</option>
                          </select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createForm.control}
                    name="availableSlots"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Slots</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="0"
                            {...field}
                            onChange={(e) => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={createForm.control}
                    name="totalSlots"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Total Slots</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="0"
                            {...field}
                            onChange={(e) => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={createForm.control}
                  name="requirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Requirements (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter any requirements" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={createForm.control}
                  name="benefits"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Benefits (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter spiritual benefits" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsCreateOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending}>
                    {createMutation.isPending ? "Creating..." : "Create"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* All Seva Categories Section */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-xl font-semibold">All Seva Categories</CardTitle>
              <CardDescription className="mt-1">
                Manage all seva categories and their details.
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCategoryFilter("all")}
              className={`${categoryFilter === "all" ? "bg-blue-100 text-blue-700 border-blue-300" : ""}`}
            >
              All Categories
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(categoryLabels).map(([key, label]) => {
              const Icon = categoryIcons[key as keyof typeof categoryIcons];
              const count = sevaTypes.filter(s => s.category === key).length;
              const activeCount = sevaTypes.filter(s => s.category === key && s.isActive).length;
              const isSelected = categoryFilter === key;
              
              return (
                <div
                  key={key}
                  onClick={() => setCategoryFilter(key)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md ${
                    isSelected 
                      ? categoryColors[key as keyof typeof categoryColors].replace('bg-', 'bg-').replace('text-', 'text-') + ' border-current shadow-md'
                      : 'bg-white hover:bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`h-5 w-5 ${isSelected ? '' : 'text-gray-600'}`} />
                    <Badge variant={isSelected ? "default" : "secondary"}>
                      {count} total
                    </Badge>
                  </div>
                  <h3 className={`font-medium mb-1 ${isSelected ? '' : 'text-gray-900'}`}>
                    {label}
                  </h3>
                  <p className={`text-sm ${isSelected ? 'text-current opacity-80' : 'text-gray-500'}`}>
                    {activeCount} active sevas
                  </p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Status Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Status Legend</CardTitle>
          <CardDescription>
            Understanding the color-coded availability status system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(statusConfig).map(([status, config]) => (
              <div key={status} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${config.dotColor}`}></div>
                <Badge className={`border ${config.color}`}>
                  {config.label}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Seva Types Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            {categoryFilter === "all" 
              ? "All Seva Types" 
              : categoryLabels[categoryFilter as keyof typeof categoryLabels] || "Seva Types"
            }
          </CardTitle>
          <CardDescription>
            {categoryFilter === "all"
              ? "Manage all types of sevas offered by the temple"
              : `Showing ${filteredSevaTypes.length} seva(s) in this category`
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Availability Status</TableHead>
                <TableHead>Slots</TableHead>
                <TableHead>Active</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSevaTypes.map((seva) => {
                const Icon = categoryIcons[seva.category];
                return (
                  <TableRow key={seva.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{seva.name}</div>
                        <div className="text-sm text-muted-foreground line-clamp-2">
                          {seva.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={categoryColors[seva.category]}>
                        <Icon className="h-3 w-3 mr-1" />
                        {categoryLabels[seva.category]}
                      </Badge>
                    </TableCell>
                    <TableCell>₹{seva.price}</TableCell>
                    <TableCell>{seva.duration}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${statusConfig[seva.status]?.dotColor || 'bg-gray-500'}`}></div>
                        <Badge className={`border ${statusConfig[seva.status]?.color || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                          {statusConfig[seva.status]?.label || seva.status}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {seva.availableSlots !== undefined && seva.totalSlots !== undefined
                          ? `${seva.availableSlots}/${seva.totalSlots}`
                          : 'N/A'
                        }
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={seva.isActive}
                          onCheckedChange={(checked) => handleToggleActive(seva.id, checked)}
                          disabled={toggleActiveMutation.isPending}
                        />
                        <span className="text-sm">
                          {seva.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(seva)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(seva.id)}
                          disabled={deleteMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
              {filteredSevaTypes.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    No seva types found for the selected category
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Seva Type</DialogTitle>
            <DialogDescription>
              Update the seva type information
            </DialogDescription>
          </DialogHeader>
          <Form {...editForm}>
            <form onSubmit={editForm.handleSubmit(handleUpdate)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={editForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter seva name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={editForm.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <FormControl>
                        <select {...field} className="w-full p-2 border rounded-md">
                          <option value="special_occasion">Special Occasion Sevas</option>
                          <option value="vedic_chanting">Vedic Chanting Sevas</option>
                          <option value="annadana">Annadana Seva</option>
                          <option value="daily_pooja">Daily Pooja Seva</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={editForm.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter seva description" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={editForm.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (₹)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="0"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={editForm.control}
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
              </div>
              <div className="grid grid-cols-3 gap-4">
                <FormField
                  control={editForm.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Availability Status</FormLabel>
                      <FormControl>
                        <select {...field} className="w-full p-2 border rounded-md">
                          <option value="available">Available</option>
                          <option value="quota_full">Quota is Full</option>
                          <option value="quota_not_released">Quota Not Released</option>
                          <option value="filling_fast">Filling Fast</option>
                          <option value="not_available">Slot Not Available</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={editForm.control}
                  name="availableSlots"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Available Slots</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="0"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={editForm.control}
                  name="totalSlots"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Total Slots</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="0"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={editForm.control}
                name="requirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Requirements (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter any requirements" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="benefits"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Benefits (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter spiritual benefits" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={updateMutation.isPending}>
                  {updateMutation.isPending ? "Updating..." : "Update"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Status Legend */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Status Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {Object.entries(statusConfig).map(([key, config]) => (
              <div key={key} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${config.dotColor}`}></div>
                <Badge className={`border ${config.color}`}>
                  {config.label}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}