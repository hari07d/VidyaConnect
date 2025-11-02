import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertSevaGroupSchema, type SevaGroup } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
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
  Church, 
  Plus, 
  Pencil, 
  Trash2, 
  Upload, 
  X,
  ImageIcon,
  Loader2
} from "lucide-react";
import { format } from "date-fns";

const formSchema = insertSevaGroupSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  images: z.array(z.string()).min(1, "At least one image is required"),
});

type FormData = z.infer<typeof formSchema>;

export default function ServiceGroupsManager() {
  const { toast } = useToast();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<SevaGroup | null>(null);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState<number | null>(null);

  const { data: groups = [], isLoading } = useQuery<SevaGroup[]>({
    queryKey: ["/api/admin/seva-groups"],
  });

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      images: [],
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/admin/seva-groups", data);
      if (!response.ok) throw new Error("Failed to create service group");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Service group created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      resetForm();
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
    mutationFn: async ({ id, data }: { id: number; data: FormData }) => {
      const response = await apiRequest("PATCH", `/api/admin/seva-groups/${id}`, data);
      if (!response.ok) throw new Error("Failed to update service group");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Service group updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      resetForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: async ({ id, isEnabled }: { id: number; isEnabled: boolean }) => {
      const response = await apiRequest("PATCH", `/api/admin/seva-groups/${id}/toggle-status`, {
        isEnabled,
      });
      if (!response.ok) throw new Error("Failed to toggle service group status");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Service group status updated",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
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
      const response = await apiRequest("DELETE", `/api/admin/seva-groups/${id}`, {});
      if (!response.ok) throw new Error("Failed to delete service group");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Service group deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/seva-groups"] });
      setDeleteDialogOpen(false);
      setGroupToDelete(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImages(true);
    const uploadedUrls: string[] = [];

    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("image", file);

        const response = await fetch("/api/upload/image", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) throw new Error("Failed to upload image");
        
        const data = await response.json();
        uploadedUrls.push(data.url);
      }

      const newImages = [...imageUrls, ...uploadedUrls];
      setImageUrls(newImages);
      form.setValue("images", newImages);

      toast({
        title: "Success",
        description: `${uploadedUrls.length} image(s) uploaded successfully`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload images",
        variant: "destructive",
      });
    } finally {
      setUploadingImages(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = imageUrls.filter((_, i) => i !== index);
    setImageUrls(newImages);
    form.setValue("images", newImages);
  };

  const resetForm = () => {
    form.reset();
    setImageUrls([]);
    setIsFormOpen(false);
    setEditingGroup(null);
  };

  const handleEdit = (group: SevaGroup) => {
    setEditingGroup(group);
    form.setValue("name", group.name);
    form.setValue("description", group.description);
    const groupImages = Array.isArray(group.images) ? group.images : [];
    setImageUrls(groupImages);
    form.setValue("images", groupImages);
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    setGroupToDelete(id);
    setDeleteDialogOpen(true);
  };

  const onSubmit = (data: FormData) => {
    if (editingGroup) {
      updateMutation.mutate({ id: editingGroup.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-orange-900 flex items-center gap-2">
            <Church className="h-8 w-8" />
            Service Groups Manager
          </h1>
          <p className="text-gray-600 mt-1">
            Create and manage seva service groups
          </p>
        </div>
        <Button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="bg-orange-600 hover:bg-orange-700"
          data-testid="button-new-service-group"
        >
          <Plus className="h-4 w-4 mr-2" />
          {isFormOpen ? "Cancel" : "New Service Group"}
        </Button>
      </div>

      {/* Create/Edit Form */}
      {isFormOpen && (
        <Card className="border-2 border-orange-200 shadow-lg">
          <CardHeader className="bg-gradient-to-br from-orange-50 to-amber-50">
            <CardTitle className="text-xl text-orange-900">
              {editingGroup ? "Edit Service Group" : "Create New Service Group"}
            </CardTitle>
            <CardDescription>
              {editingGroup ? "Update the service group details" : "Add a new service group for temple activities"}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Group Name *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Sri Durga Sannidhi"
                          {...field}
                          data-testid="input-group-name"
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
                      <FormLabel>Description *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe the service group..."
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
                  control={form.control}
                  name="images"
                  render={() => (
                    <FormItem>
                      <FormLabel>Images *</FormLabel>
                      <FormControl>
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <Button
                              type="button"
                              variant="outline"
                              className="border-orange-300 text-orange-700 hover:bg-orange-50"
                              onClick={() => document.getElementById("image-upload")?.click()}
                              disabled={uploadingImages}
                              data-testid="button-upload-image"
                            >
                              {uploadingImages ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Uploading...
                                </>
                              ) : (
                                <>
                                  <Upload className="h-4 w-4 mr-2" />
                                  Add Images
                                </>
                              )}
                            </Button>
                            <input
                              id="image-upload"
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden"
                              onChange={handleImageUpload}
                            />
                          </div>

                          {/* Image Preview Grid */}
                          {imageUrls.length > 0 && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              {imageUrls.map((url, index) => (
                                <div
                                  key={index}
                                  className="relative group rounded-lg overflow-hidden border-2 border-orange-200"
                                  data-testid={`image-preview-${index}`}
                                >
                                  <img
                                    src={url}
                                    alt={`Service group image ${index + 1}`}
                                    className="w-full h-32 object-cover"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => removeImage(index)}
                                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                    data-testid={`button-remove-image-${index}`}
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          {imageUrls.length === 0 && (
                            <div className="border-2 border-dashed border-orange-200 rounded-lg p-8 text-center">
                              <ImageIcon className="h-12 w-12 text-orange-300 mx-auto mb-2" />
                              <p className="text-gray-500 text-sm">
                                No images uploaded yet. Click "Add Images" to upload.
                              </p>
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="bg-orange-600 hover:bg-orange-700 flex-1"
                    disabled={createMutation.isPending || updateMutation.isPending}
                    data-testid="button-submit-group"
                  >
                    {createMutation.isPending || updateMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        {editingGroup ? "Updating..." : "Creating..."}
                      </>
                    ) : (
                      <>
                        {editingGroup ? "Update Service Group" : "Create Service Group"}
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetForm}
                    data-testid="button-cancel"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}

      {/* Service Groups List */}
      <Card className="border-2 border-orange-200 shadow-lg">
        <CardHeader className="bg-gradient-to-br from-orange-50 to-amber-50">
          <CardTitle className="text-xl text-orange-900">Existing Service Groups</CardTitle>
          <CardDescription>
            Manage and toggle service groups status
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
            </div>
          ) : groups.length === 0 ? (
            <div className="text-center py-12">
              <Church className="h-16 w-16 text-orange-300 mx-auto mb-4" />
              <p className="text-gray-600">No service groups found</p>
              <p className="text-sm text-gray-500 mt-2">
                Create your first service group to get started
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Images</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {groups.map((group) => {
                    const groupImages = Array.isArray(group.images) ? group.images : [];
                    return (
                      <TableRow key={group.id} data-testid={`row-group-${group.id}`}>
                        <TableCell className="font-medium">{group.name}</TableCell>
                        <TableCell className="max-w-xs">
                          <div className="truncate text-sm text-gray-600">
                            {group.description}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {groupImages.slice(0, 3).map((url, idx) => (
                              <img
                                key={idx}
                                src={url}
                                alt={`${group.name} image ${idx + 1}`}
                                className="h-10 w-10 object-cover rounded border border-orange-200"
                              />
                            ))}
                            {groupImages.length > 3 && (
                              <div className="h-10 w-10 bg-orange-100 rounded border border-orange-200 flex items-center justify-center text-xs text-orange-700">
                                +{groupImages.length - 3}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {group.createdAt ? format(new Date(group.createdAt), "MMM d, yyyy") : "N/A"}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={group.isEnabled}
                              onCheckedChange={(checked) =>
                                toggleMutation.mutate({ id: group.id, isEnabled: checked })
                              }
                              disabled={toggleMutation.isPending}
                              data-testid={`switch-enable-${group.id}`}
                            />
                            <Badge
                              variant={group.isEnabled ? "default" : "secondary"}
                              className={
                                group.isEnabled
                                  ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                                  : "bg-gray-100 text-gray-800 border-gray-200"
                              }
                            >
                              {group.isEnabled ? "Enabled" : "Disabled"}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(group)}
                              data-testid={`button-edit-${group.id}`}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(group.id)}
                              className="text-red-600 hover:bg-red-50 border-red-200"
                              data-testid={`button-delete-${group.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this service group. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => groupToDelete && deleteMutation.mutate(groupToDelete)}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
