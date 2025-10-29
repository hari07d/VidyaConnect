import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import type { SevaGroup } from "@shared/schema";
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
import { Switch } from "@/components/ui/switch";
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
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { Edit, Trash2, Plus, Upload, X, Church } from "lucide-react";

const sevaGroupSchema = z.object({
  name: z.string().min(1, "Group name is required"),
  description: z.string().min(1, "Description is required"),
  images: z.array(z.string()).default([]),
  isEnabled: z.boolean().default(true),
});

type SevaGroupFormData = z.infer<typeof sevaGroupSchema>;

export default function SevaGroupsManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<SevaGroup | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();

  const { data: sevaGroups = [], refetch } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  const form = useForm<SevaGroupFormData>({
    resolver: zodResolver(sevaGroupSchema),
    defaultValues: {
      name: "",
      description: "",
      images: [],
      isEnabled: true,
    },
  });

  const editForm = useForm<SevaGroupFormData>({
    resolver: zodResolver(sevaGroupSchema),
    defaultValues: {
      name: "",
      description: "",
      images: [],
      isEnabled: true,
    },
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const newImages: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append("image", file);

        const response = await fetch("/api/admin/upload-image", {
          method: "POST",
          body: formData,
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Failed to upload image");
        }

        const data = await response.json();
        newImages.push(data.imageUrl);
      }

      if (isEdit) {
        const currentImages = editForm.getValues("images") || [];
        editForm.setValue("images", [...currentImages, ...newImages]);
      } else {
        const currentImages = form.getValues("images") || [];
        form.setValue("images", [...currentImages, ...newImages]);
      }

      setUploadedImages((prev) => [...prev, ...newImages]);

      toast({
        title: "Success",
        description: `${newImages.length} image(s) uploaded successfully`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to upload images",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (imageUrl: string, isEdit: boolean = false) => {
    if (isEdit) {
      const currentImages = editForm.getValues("images") || [];
      editForm.setValue(
        "images",
        currentImages.filter((img) => img !== imageUrl)
      );
    } else {
      const currentImages = form.getValues("images") || [];
      form.setValue(
        "images",
        currentImages.filter((img) => img !== imageUrl)
      );
    }
    setUploadedImages((prev) => prev.filter((img) => img !== imageUrl));
  };

  async function onSubmit(values: SevaGroupFormData) {
    try {
      setIsSubmitting(true);

      const response = await fetch("/api/admin/seva-groups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
        credentials: "include",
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
        throw new Error(data.message || "Failed to create seva group");
      }

      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsAddOpen(false);
      form.reset();
      setUploadedImages([]);

      toast({
        title: "Success",
        description: "Seva group created successfully",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create seva group",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleEdit(group: SevaGroup) {
    setSelectedGroup(group);
    const images = Array.isArray(group.images) ? group.images : [];
    editForm.reset({
      name: group.name,
      description: group.description,
      images: images,
      isEnabled: group.isEnabled,
    });
    setUploadedImages(images);
    setIsEditOpen(true);
  }

  async function onEditSubmit(values: SevaGroupFormData) {
    if (!selectedGroup) return;

    try {
      setIsSubmitting(true);

      const response = await fetch(`/api/admin/seva-groups/${selectedGroup.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
        credentials: "include",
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
        throw new Error(data.message || "Failed to update seva group");
      }

      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsEditOpen(false);
      setSelectedGroup(null);
      editForm.reset();
      setUploadedImages([]);

      toast({
        title: "Success",
        description: "Seva group updated successfully",
      });
    } catch (error) {
      console.error("Update error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update seva group",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleToggleStatus(group: SevaGroup) {
    try {
      const response = await fetch(`/api/admin/seva-groups/${group.id}/toggle-status`, {
        method: "PATCH",
        credentials: "include",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to toggle status");
      }

      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });

      toast({
        title: "Success",
        description: `Seva group ${group.isEnabled ? "disabled" : "enabled"} successfully`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to toggle status",
      });
    }
  }

  function handleDeleteClick(group: SevaGroup) {
    setSelectedGroup(group);
    setIsDeleteOpen(true);
  }

  async function handleDeleteConfirm() {
    if (!selectedGroup) return;

    try {
      const response = await fetch(`/api/admin/seva-groups/${selectedGroup.id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to delete seva group");
      }

      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsDeleteOpen(false);
      setSelectedGroup(null);

      toast({
        title: "Success",
        description: "Seva group deleted successfully",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete seva group",
      });
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Church className="h-6 w-6 text-orange-600" />
                Seva Groups Management
              </CardTitle>
              <CardDescription>Manage seva groups and categories</CardDescription>
            </div>
            <Button onClick={() => setIsAddOpen(true)} data-testid="button-add-seva-group">
              <Plus className="mr-2 h-4 w-4" />
              Add Seva Group
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Images</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sevaGroups.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8">
                      <div className="text-gray-500">
                        <Church className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p>No seva groups found</p>
                        <p className="text-sm">Click "Add Seva Group" to create one</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  sevaGroups.map((group) => {
                    const images = Array.isArray(group.images) ? group.images : [];
                    return (
                      <TableRow key={group.id} data-testid={`row-seva-group-${group.id}`}>
                        <TableCell className="font-medium">{group.name}</TableCell>
                        <TableCell className="max-w-md">
                          <p className="line-clamp-2 text-sm text-gray-600">{group.description}</p>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {images.slice(0, 3).map((img, idx) => (
                              <img
                                key={idx}
                                src={img}
                                alt={`${group.name} image ${idx + 1}`}
                                className="h-10 w-10 rounded object-cover border"
                              />
                            ))}
                            {images.length > 3 && (
                              <div className="h-10 w-10 rounded bg-gray-100 flex items-center justify-center text-xs">
                                +{images.length - 3}
                              </div>
                            )}
                            {images.length === 0 && (
                              <span className="text-gray-400 text-sm">No images</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={group.isEnabled}
                              onCheckedChange={() => handleToggleStatus(group)}
                              data-testid={`switch-toggle-${group.id}`}
                            />
                            <Badge variant={group.isEnabled ? "default" : "secondary"}>
                              {group.isEnabled ? "Enabled" : "Disabled"}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => handleEdit(group)}
                              data-testid={`button-edit-${group.id}`}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => handleDeleteClick(group)}
                              data-testid={`button-delete-${group.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Seva Group</DialogTitle>
            <DialogDescription>
              Create a new seva group with name, description, and images
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Group Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Daily Pooja" {...field} data-testid="input-group-name" />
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
                        placeholder="Enter group description"
                        {...field}
                        rows={3}
                        data-testid="input-description"
                      />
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
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleImageUpload(e, false)}
                            disabled={isUploading}
                            className="flex-1"
                            data-testid="input-image-upload"
                          />
                          <Button type="button" variant="outline" disabled={isUploading}>
                            <Upload className="h-4 w-4 mr-2" />
                            {isUploading ? "Uploading..." : "Upload"}
                          </Button>
                        </div>
                        {form.watch("images") && (form.watch("images") as string[]).length > 0 && (
                          <div className="grid grid-cols-3 gap-4">
                            {(form.watch("images") as string[]).map((img: string, idx: number) => (
                              <div key={idx} className="relative group">
                                <img
                                  src={img}
                                  alt={`Upload ${idx + 1}`}
                                  className="w-full h-32 object-cover rounded border"
                                />
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="icon"
                                  className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => removeImage(img, false)}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="isEnabled"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Enable Group</FormLabel>
                      <div className="text-sm text-gray-500">
                        Make this seva group visible to users
                      </div>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="switch-enable"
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
                    setIsAddOpen(false);
                    form.reset();
                    setUploadedImages([]);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} data-testid="button-save-group">
                  {isSubmitting ? "Saving..." : "Save Group"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Seva Group</DialogTitle>
            <DialogDescription>Update seva group details</DialogDescription>
          </DialogHeader>
          <Form {...editForm}>
            <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="space-y-4">
              <FormField
                control={editForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Group Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Daily Pooja" {...field} data-testid="input-edit-name" />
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
                        placeholder="Enter group description"
                        {...field}
                        rows={3}
                        data-testid="input-edit-description"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={editForm.control}
                name="images"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Images</FormLabel>
                    <FormControl>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleImageUpload(e, true)}
                            disabled={isUploading}
                            className="flex-1"
                            data-testid="input-edit-image-upload"
                          />
                          <Button type="button" variant="outline" disabled={isUploading}>
                            <Upload className="h-4 w-4 mr-2" />
                            {isUploading ? "Uploading..." : "Upload"}
                          </Button>
                        </div>
                        {editForm.watch("images") && (editForm.watch("images") as string[]).length > 0 && (
                          <div className="grid grid-cols-3 gap-4">
                            {(editForm.watch("images") as string[]).map((img: string, idx: number) => (
                              <div key={idx} className="relative group">
                                <img
                                  src={img}
                                  alt={`Upload ${idx + 1}`}
                                  className="w-full h-32 object-cover rounded border"
                                />
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="icon"
                                  className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => removeImage(img, true)}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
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
                  <FormItem className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Enable Group</FormLabel>
                      <div className="text-sm text-gray-500">
                        Make this seva group visible to users
                      </div>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="switch-edit-enable"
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
                    setIsEditOpen(false);
                    setSelectedGroup(null);
                    editForm.reset();
                    setUploadedImages([]);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} data-testid="button-update-group">
                  {isSubmitting ? "Updating..." : "Update Group"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the seva group "{selectedGroup?.name}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
