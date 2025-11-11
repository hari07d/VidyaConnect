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
import { Plus, Edit2, Trash2, Clock, Users, MoreHorizontal, Star, Upload, X } from "lucide-react";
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
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<InsertSevaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: "daily_pooja",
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
      try {
        let imageUrl = data.imageUrl;
        
        // Upload image if selected
        if (selectedImage) {
          const formData = new FormData();
          formData.append('image', selectedImage);
          
          const uploadRes = await fetch('/api/upload-image', {
            method: 'POST',
            body: formData,
          });
          
          if (!uploadRes.ok) {
            throw new Error('Image upload failed');
          }
          
          const uploadData = await uploadRes.json();
          imageUrl = uploadData.url;
        }
        
        const res = await apiRequest("POST", "/api/admin/seva-types", { ...data, imageUrl });
        
        if (!res.ok) {
          const errorText = await res.text();
          console.error('Server error:', errorText);
          throw new Error(`Server error: ${res.status}`);
        }
        
        return await res.json();
      } catch (error) {
        console.error('Create mutation error:', error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      setIsDialogOpen(false);
      form.reset();
      setSelectedImage(null);
      setImagePreview(null);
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
      try {
        let imageUrl = data.imageUrl;
        
        // Upload image if selected
        if (selectedImage) {
          const formData = new FormData();
          formData.append('image', selectedImage);
          
          const uploadRes = await fetch('/api/upload-image', {
            method: 'POST',
            body: formData,
          });
          
          if (!uploadRes.ok) {
            throw new Error('Image upload failed');
          }
          
          const uploadData = await uploadRes.json();
          imageUrl = uploadData.url;
        }
        
        const res = await apiRequest("PATCH", `/api/admin/seva-types/${id}`, { ...data, imageUrl });
        
        if (!res.ok) {
          const errorText = await res.text();
          console.error('Server error:', errorText);
          throw new Error(`Server error: ${res.status}`);
        }
        
        return await res.json();
      } catch (error) {
        console.error('Update mutation error:', error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-types"] });
      setIsDialogOpen(false);
      setEditingSevaType(null);
      form.reset();
      setSelectedImage(null);
      setImagePreview(null);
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
      await apiRequest("DELETE", `/api/admin/seva-types/${id}`);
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
      const res = await apiRequest("PATCH", `/api/admin/seva-types/${id}`, { status });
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

  const onSubmit = async (data: InsertSevaType) => {
    console.log('=== FORM SUBMISSION STARTED ===');
    console.log('Form data:', data);
    console.log('Form errors:', form.formState.errors);
    console.log('Form valid:', form.formState.isValid);
    console.log('Selected image:', selectedImage);
    
    try {
      if (editingSevaType) {
        updateMutation.mutate({ id: editingSevaType.id, ...data });
      } else {
        console.log('Calling createMutation.mutate...');
        createMutation.mutate(data);
      }
    } catch (error) {
      console.error('Submit error:', error);
      toast({
        title: "Submission Error",
        description: String(error),
        variant: "destructive"
      });
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
  };

  const handleEdit = (sevaType: SevaType) => {
    setEditingSevaType(sevaType);
    form.setValue("name", sevaType.name);
    form.setValue("status", sevaType.status || "available");
    if (sevaType.imageUrl) {
      setImagePreview(sevaType.imageUrl);
    }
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
      category: "daily_pooja",
      isActive: true,
      status: "available"
    });
    setEditingSevaType(null);
    setSelectedImage(null);
    setImagePreview(null);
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
              <form onSubmit={form.handleSubmit(onSubmit, (errors) => {
                console.error('Form validation errors:', errors);
                toast({
                  title: "Form Validation Error",
                  description: `Please check: ${Object.keys(errors).join(', ')}`,
                  variant: "destructive"
                });
              })} className="space-y-4">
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
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Availability Status</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-status">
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
                
                {/* Image Upload */}
                <div className="space-y-2">
                  <FormLabel>Seva Image</FormLabel>
                  <div className="flex flex-col gap-4">
                    {imagePreview ? (
                      <div className="relative w-full h-48 rounded-lg overflow-hidden border-2 border-dashed border-gray-300">
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          className="w-full h-full object-cover"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={handleRemoveImage}
                          data-testid="button-remove-image"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-full">
                        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-10 h-10 mb-3 text-gray-400" />
                            <p className="mb-2 text-sm text-gray-500">
                              <span className="font-semibold">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">PNG, JPG or WEBP (MAX. 5MB)</p>
                          </div>
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageSelect}
                            data-testid="input-image-upload"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                </div>
                
                <DialogFooter>
                  <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending} data-testid="button-submit-seva">
                    {editingSevaType ? "Update Seva" : "Create Seva"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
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
                  <TableHead>Image</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dailyPoojaSevas.map((seva) => (
                  <TableRow key={seva.id}>
                    <TableCell>
                      {seva.imageUrl ? (
                        <img 
                          src={seva.imageUrl} 
                          alt={seva.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Clock className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{seva.name}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${statusConfig[seva.status as keyof typeof statusConfig]?.dotColor || 'bg-gray-500'}`}></div>
                        <Badge className={statusConfig[seva.status as keyof typeof statusConfig]?.color || 'bg-gray-100 text-gray-800'}>
                          {statusConfig[seva.status as keyof typeof statusConfig]?.label || seva.status}
                        </Badge>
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