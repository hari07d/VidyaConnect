import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertSevaGroupSchema, type SevaGroup } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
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
  DialogFooter,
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Plus, Pencil, Trash2, CheckCircle2, XCircle, Church, Upload, X, Image as ImageIcon } from "lucide-react";

const sevaGroupFormSchema = insertSevaGroupSchema.extend({
  images: z.array(z.string()).default([]),
});

type SevaGroupFormData = z.infer<typeof sevaGroupFormSchema>;

export default function SevaGroupsManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<SevaGroup | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Fetch seva groups (admin-only endpoint)
  const { data: sevaGroups = [], isLoading } = useQuery<SevaGroup[]>({
    queryKey: ["/api/admin/seva-groups"],
  });

  // Form for add dialog
  const addForm = useForm<SevaGroupFormData>({
    resolver: zodResolver(sevaGroupFormSchema),
    defaultValues: {
      name: "",
      description: "",
      images: [],
      isEnabled: true,
    },
  });

  // Form for edit dialog
  const editForm = useForm<SevaGroupFormData>({
    resolver: zodResolver(sevaGroupFormSchema),
    defaultValues: {
      name: "",
      description: "",
      images: [],
      isEnabled: true,
    },
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: async (data: SevaGroupFormData) => {
      const response = await apiRequest("POST", "/api/admin/seva-groups", data);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create seva group");
      }
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      toast({
        title: "Success",
        description: "Seva group created successfully",
      });
      setIsAddDialogOpen(false);
      addForm.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: SevaGroupFormData }) => {
      const response = await apiRequest("PATCH", `/api/admin/seva-groups/${id}`, data);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to update seva group");
      }
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      toast({
        title: "Success",
        description: "Seva group updated successfully",
      });
      setIsEditDialogOpen(false);
      setSelectedGroup(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("DELETE", `/api/admin/seva-groups/${id}`);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete seva group");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      toast({
        title: "Success",
        description: "Seva group deleted successfully",
      });
      setIsDeleteDialogOpen(false);
      setSelectedGroup(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Toggle status mutation
  const toggleStatusMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("PATCH", `/api/admin/seva-groups/${id}/toggle-status`, undefined);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to toggle status");
      }
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      toast({
        title: "Success",
        description: "Seva group status updated successfully",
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

  const onAddSubmit = (data: SevaGroupFormData) => {
    createMutation.mutate(data);
  };

  const onEditSubmit = (data: SevaGroupFormData) => {
    if (!selectedGroup) return;
    updateMutation.mutate({ id: selectedGroup.id, data });
  };

  const handleEdit = (group: SevaGroup) => {
    setSelectedGroup(group);
    editForm.reset({
      name: group.name,
      description: group.description,
      images: group.images || [],
      isEnabled: group.isEnabled,
    });
    setIsEditDialogOpen(true);
  };

  const handleDelete = (group: SevaGroup) => {
    setSelectedGroup(group);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedGroup) {
      deleteMutation.mutate(selectedGroup.id);
    }
  };

  const handleToggleStatus = (id: number) => {
    toggleStatusMutation.mutate(id);
  };

  // Upload image handler
  const handleImageUpload = async (file: File, form: typeof addForm | typeof editForm) => {
    try {
      setIsUploading(true);
      
      // Create FormData and upload
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to upload image');
      }
      
      const data = await response.json();
      
      // Add the uploaded image URL to the images array
      const currentImages = form.getValues('images') || [];
      form.setValue('images', [...currentImages, data.url]);
      
      toast({
        title: "Success",
        description: "Image uploaded successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to upload image",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Remove image from form
  const handleRemoveImage = (index: number, form: typeof addForm | typeof editForm) => {
    const currentImages = form.getValues('images') || [];
    const updatedImages = currentImages.filter((_, i) => i !== index);
    form.setValue('images', updatedImages);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Church className="h-6 w-6 text-orange-600" />
                Seva Groups (Categories)
              </CardTitle>
              <CardDescription>
                Manage seva categories that group related seva items together
              </CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-orange-600 hover:bg-orange-700" data-testid="button-add-seva-group">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Seva Group
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Seva Group</DialogTitle>
                  <DialogDescription>
                    Create a new category to organize seva items
                  </DialogDescription>
                </DialogHeader>
                <Form {...addForm}>
                  <form onSubmit={addForm.handleSubmit(onAddSubmit)} className="space-y-4">
                    <FormField
                      control={addForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Sri Durga Sannidhi" {...field} data-testid="input-group-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={addForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe this seva group..."
                              rows={4}
                              {...field}
                              data-testid="input-group-description"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {/* Image Upload Section */}
                    <FormField
                      control={addForm.control}
                      name="images"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Images</FormLabel>
                          <FormControl>
                            <div className="space-y-4">
                              {/* Display uploaded images */}
                              {field.value && field.value.length > 0 && (
                                <div className="grid grid-cols-3 gap-4">
                                  {field.value.map((imageUrl, index) => (
                                    <div key={index} className="relative group">
                                      <img
                                        src={imageUrl}
                                        alt={`Group image ${index + 1}`}
                                        className="w-full h-32 object-cover rounded-lg border"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveImage(index, addForm)}
                                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                        data-testid={`button-remove-image-${index}`}
                                      >
                                        <X className="h-4 w-4" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                              
                              {/* Upload button */}
                              <div className="flex items-center gap-2">
                                <Input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      handleImageUpload(file, addForm);
                                      e.target.value = ''; // Reset input
                                    }
                                  }}
                                  className="hidden"
                                  id="add-image-upload"
                                  data-testid="input-image-upload"
                                />
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => document.getElementById('add-image-upload')?.click()}
                                  disabled={isUploading}
                                  className="w-full"
                                  data-testid="button-upload-image"
                                >
                                  {isUploading ? (
                                    <>
                                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600 mr-2"></div>
                                      Uploading...
                                    </>
                                  ) : (
                                    <>
                                      <Upload className="mr-2 h-4 w-4" />
                                      Add Image
                                    </>
                                  )}
                                </Button>
                              </div>
                              <FormDescription>
                                Upload images for this seva group (optional)
                              </FormDescription>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={addForm.control}
                      name="isEnabled"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Enabled
                            </FormLabel>
                            <FormDescription>
                              Make this seva group visible to users
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-group-enabled"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <DialogFooter>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsAddDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="bg-orange-600 hover:bg-orange-700"
                        disabled={createMutation.isPending}
                        data-testid="button-submit-add-group"
                      >
                        {createMutation.isPending ? "Creating..." : "Create Group"}
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
              <p className="text-gray-500 mt-2">Loading seva groups...</p>
            </div>
          ) : sevaGroups.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Church className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-lg font-medium">No seva groups found</p>
              <p className="text-sm">Create your first seva group to get started</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Images</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sevaGroups.map((group) => (
                    <TableRow key={group.id} data-testid={`row-seva-group-${group.id}`}>
                      <TableCell className="font-medium">{group.name}</TableCell>
                      <TableCell className="max-w-md">
                        <div className="truncate">{group.description}</div>
                      </TableCell>
                      <TableCell>
                        {group.images && group.images.length > 0 ? (
                          <div className="flex -space-x-2">
                            {group.images.slice(0, 3).map((imageUrl, idx) => (
                              <img
                                key={idx}
                                src={imageUrl}
                                alt={`${group.name} image ${idx + 1}`}
                                className="w-10 h-10 rounded-full border-2 border-white object-cover"
                              />
                            ))}
                            {group.images.length > 3 && (
                              <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                                +{group.images.length - 3}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-gray-400 text-sm">
                            <ImageIcon className="h-4 w-4" />
                            <span>No images</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={group.isEnabled}
                            onCheckedChange={() => handleToggleStatus(group.id)}
                            data-testid={`switch-status-${group.id}`}
                          />
                          {group.isEnabled ? (
                            <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
                              <CheckCircle2 className="mr-1 h-3 w-3" />
                              Enabled
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-gray-100 text-gray-800">
                              <XCircle className="mr-1 h-3 w-3" />
                              Disabled
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {group.createdAt ? new Date(group.createdAt).toLocaleDateString() : "N/A"}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(group)}
                            data-testid={`button-edit-${group.id}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(group)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            data-testid={`button-delete-${group.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Seva Group</DialogTitle>
            <DialogDescription>
              Update the seva group details
            </DialogDescription>
          </DialogHeader>
          <Form {...editForm}>
            <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="space-y-4">
              <FormField
                control={editForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Sri Durga Sannidhi" {...field} />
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
                    <FormLabel>Description *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe this seva group..."
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {/* Image Upload Section */}
              <FormField
                control={editForm.control}
                name="images"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Images</FormLabel>
                    <FormControl>
                      <div className="space-y-4">
                        {/* Display uploaded images */}
                        {field.value && field.value.length > 0 && (
                          <div className="grid grid-cols-3 gap-4">
                            {field.value.map((imageUrl, index) => (
                              <div key={index} className="relative group">
                                <img
                                  src={imageUrl}
                                  alt={`Group image ${index + 1}`}
                                  className="w-full h-32 object-cover rounded-lg border"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveImage(index, editForm)}
                                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                  data-testid={`button-remove-edit-image-${index}`}
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {/* Upload button */}
                        <div className="flex items-center gap-2">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                handleImageUpload(file, editForm);
                                e.target.value = ''; // Reset input
                              }
                            }}
                            className="hidden"
                            id="edit-image-upload"
                            data-testid="input-edit-image-upload"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => document.getElementById('edit-image-upload')?.click()}
                            disabled={isUploading}
                            className="w-full"
                            data-testid="button-upload-edit-image"
                          >
                            {isUploading ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600 mr-2"></div>
                                Uploading...
                              </>
                            ) : (
                              <>
                                <Upload className="mr-2 h-4 w-4" />
                                Add Image
                              </>
                            )}
                          </Button>
                        </div>
                        <FormDescription>
                          Upload images for this seva group (optional)
                        </FormDescription>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={editForm.control}
                name="isEnabled"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">
                        Enabled
                      </FormLabel>
                      <FormDescription>
                        Make this seva group visible to users
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditDialogOpen(false);
                    setSelectedGroup(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700"
                  disabled={updateMutation.isPending}
                  data-testid="button-submit-edit-group"
                >
                  {updateMutation.isPending ? "Updating..." : "Update Group"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Seva Group</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedGroup?.name}"? This action cannot be undone.
              All seva items in this group will need to be reassigned.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsDeleteDialogOpen(false);
                setSelectedGroup(null);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={deleteMutation.isPending}
              data-testid="button-confirm-delete-group"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
