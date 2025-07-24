import React, { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Pencil, Trash2, PlusCircle, Image as ImageIcon, CheckCircle2, XCircle, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { FormattedImage } from "@/components/ui/formatted-image";
import { HeroImage, InsertHeroImage } from "@shared/schema";
import { withAdminAuth } from "@/lib/adminAuth";

// Simplified form data type
type HeroImageFormData = {
  title: string;
  imageUrl: string;
  page: string;
  position: number;
  isActive: boolean;
  // We need to keep these for the InsertHeroImage compatibility
  description: string | null;
  altText: string | null;
};

function HeroImagesManager() {
  const { toast } = useToast();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<HeroImage | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<HeroImageFormData>({
    title: "",
    imageUrl: "",
    page: "home",
    position: 0,
    isActive: true,
    description: null,
    altText: null,
  });
  
  // Function to upload a file and get back a URL
  const uploadFile = async (file: File): Promise<string> => {
    try {
      // Generate a unique filename with timestamp to prevent caching issues
      const timestamp = new Date().getTime();
      const filename = `${timestamp}_${file.name}`;
      
      // Create a FormData object to send the file with the new filename
      const formData = new FormData();
      // Rename the file before uploading to avoid conflicts with existing files
      const renamedFile = new File([file], filename, { type: file.type });
      formData.append('file', renamedFile);
      
      console.log('Uploading file with name:', filename);
      
      // Upload the file using fetch API
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to upload file');
      }
      
      const data = await response.json();
      console.log('File upload successful, server returned URL:', data.url);
      return data.url; // Return the URL of the uploaded file
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  };

  // Fetch all hero images
  const { data: heroImages = [], isLoading } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images"],
    queryFn: async () => {
      const res = await fetch("/api/hero-images");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      return res.json();
    },
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: async (data: InsertHeroImage) => {
      const res = await apiRequest("POST", "/api/admin/hero-images", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
      toast({
        title: "Success",
        description: "Hero image created successfully",
      });
      setIsAddDialogOpen(false);
      resetForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to create hero image: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertHeroImage> }) => {
      const res = await apiRequest("PUT", `/api/admin/hero-images/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
      toast({
        title: "Success",
        description: "Hero image updated successfully",
      });
      setIsEditDialogOpen(false);
      setSelectedImage(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to update hero image: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/hero-images/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
      toast({
        title: "Success",
        description: "Hero image deleted successfully",
      });
      setIsDeleteDialogOpen(false);
      setSelectedImage(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to delete hero image: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Form handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: parseInt(value) || 0 }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, isActive: checked }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: null,
      imageUrl: "",
      altText: null,
      page: "home",
      position: 0,
      isActive: true,
    });
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // If a file was selected, upload it first
      let imageUrl = formData.imageUrl;
      if (selectedFile) {
        try {
          // Upload the file to the server
          imageUrl = await uploadFile(selectedFile);
          console.log('File uploaded successfully:', imageUrl);
        } catch (error) {
          console.error('Error uploading file:', error);
          throw new Error('Failed to upload image file');
        }
      }
      
      // Convert form data to InsertHeroImage format
      const heroImageData: InsertHeroImage = {
        ...formData,
        imageUrl,
        // Keep nullable fields
        description: formData.description,
        altText: formData.altText,
      };
      
      createMutation.mutate(heroImageData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload image",
        variant: "destructive",
      });
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedImage) return;
    
    try {
      // If a file was selected, upload it first
      let imageUrl = formData.imageUrl;
      if (selectedFile) {
        try {
          // Upload the file to the server
          imageUrl = await uploadFile(selectedFile);
          console.log('File uploaded successfully:', imageUrl);
        } catch (error) {
          console.error('Error uploading file:', error);
          throw new Error('Failed to upload image file');
        }
      }
      
      // Convert form data to InsertHeroImage format
      const heroImageData: InsertHeroImage = {
        ...formData,
        imageUrl,
        // Keep nullable fields
        description: formData.description,
        altText: formData.altText,
      };
      
      updateMutation.mutate({ id: selectedImage.id, data: heroImageData });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload image",
        variant: "destructive",
      });
    }
  };

  const handleDelete = () => {
    if (!selectedImage) return;
    deleteMutation.mutate(selectedImage.id);
  };

  const openEditDialog = (image: HeroImage) => {
    setSelectedImage(image);
    setFormData({
      title: image.title,
      description: image.description,
      imageUrl: image.imageUrl,
      altText: image.altText,
      page: image.page,
      position: image.position,
      isActive: image.isActive,
    });
    setIsEditDialogOpen(true);
  };

  const openDeleteDialog = (image: HeroImage) => {
    setSelectedImage(image);
    setIsDeleteDialogOpen(true);
  };

  // Table columns
  const columns = [
    {
      accessorKey: "imageUrl",
      header: "Image",
      cell: ({ row }: any) => (
        <div className="flex justify-center">
          <div className="relative h-12 w-20 overflow-hidden rounded-md border">
            {row.original.imageUrl ? (
              <FormattedImage
                src={row.original.imageUrl}
                alt={row.original.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-muted">
                <ImageIcon className="h-6 w-6 text-muted-foreground" />
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "page",
      header: "Page",
    },
    {
      accessorKey: "position",
      header: "Position",
      cell: ({ row }: any) => row.original.position,
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }: any) => (
        <div className="flex items-center">
          {row.original.isActive ? (
            <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
          ) : (
            <XCircle className="mr-2 h-4 w-4 text-red-500" />
          )}
          {row.original.isActive ? "Active" : "Inactive"}
        </div>
      ),
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <Pencil className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openEditDialog(row.original)}>Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={() => openDeleteDialog(row.original)}>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="container mx-auto p-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Hero Images Management</CardTitle>
              <CardDescription>Manage hero images for different pages</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Hero Image
              </Button>
              <Button 
                variant="outline" 
                onClick={async () => {
                  try {
                    const res = await fetch('/api/admin/hero-images/check-files', {
                      credentials: 'include'
                    });
                    const data = await res.json();
                    console.log('File check result:', data);
                    toast({
                      title: "File Check Complete",
                      description: data.message,
                    });
                  } catch (error) {
                    console.error('Error checking files:', error);
                    toast({
                      title: "Error",
                      description: "Failed to check files",
                      variant: "destructive",
                    });
                  }
                }}
              >
                Check Files
              </Button>
              <Button 
                variant="outline" 
                onClick={async () => {
                  try {
                    const res = await fetch('/api/admin/hero-images/cleanup-orphaned', {
                      method: 'DELETE',
                      credentials: 'include'
                    });
                    const data = await res.json();
                    console.log('Cleanup result:', data);
                    toast({
                      title: "Cleanup Complete",
                      description: data.message,
                    });
                    // Refresh the hero images list
                    queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
                  } catch (error) {
                    console.error('Error cleaning up files:', error);
                    toast({
                      title: "Error",
                      description: "Failed to clean up files",
                      variant: "destructive",
                    });
                  }
                }}
              >
                Clean Orphaned Files
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">Loading...</div>
            ) : (
              <DataTable columns={columns} data={heroImages} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Hero Image Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Hero Image</DialogTitle>
            <DialogDescription>Add a new hero image to display on the website.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="imageUpload">Image Upload</Label>
                <div className="border border-input p-2 rounded-md">
                  <Input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFile(file);
                        // Create URL for preview
                        const imageUrl = URL.createObjectURL(file);
                        setFormData((prev) => ({ ...prev, imageUrl }));
                      }
                    }}
                  />
                </div>
                {formData.imageUrl && (
                  <div className="mt-2">
                    <p className="text-sm text-muted-foreground mb-1">Preview:</p>
                    <div className="relative h-32 w-full overflow-hidden rounded-md border">
                      <FormattedImage 
                        src={formData.imageUrl} 
                        alt="Preview" 
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="page">Page</Label>
                  <Select value={formData.page} onValueChange={(value) => handleSelectChange("page", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a page" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">Home</SelectItem>
                      <SelectItem value="temple">Temple</SelectItem>
                      <SelectItem value="seva">Seva</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="wellness">Wellness</SelectItem>
                      <SelectItem value="contact">Contact</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    name="position"
                    type="number"
                    min="0"
                    value={formData.position}
                    onChange={handleNumberInputChange}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  checked={formData.isActive}
                  onCheckedChange={handleCheckboxChange}
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Creating..." : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Hero Image Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Hero Image</DialogTitle>
            <DialogDescription>Update the hero image details.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-imageUpload">Image Upload</Label>
                <div className="border border-input p-2 rounded-md">
                  <Input
                    id="edit-imageUpload"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFile(file);
                        // Create URL for preview
                        const imageUrl = URL.createObjectURL(file);
                        setFormData((prev) => ({ ...prev, imageUrl }));
                      }
                    }}
                  />
                </div>
                {formData.imageUrl && (
                  <div className="mt-2">
                    <p className="text-sm text-muted-foreground mb-1">Preview:</p>
                    <div className="relative h-32 w-full overflow-hidden rounded-md border">
                      <FormattedImage 
                        src={formData.imageUrl} 
                        alt="Preview" 
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-page">Page</Label>
                  <Select value={formData.page} onValueChange={(value) => handleSelectChange("page", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a page" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">Home</SelectItem>
                      <SelectItem value="temple">Temple</SelectItem>
                      <SelectItem value="seva">Seva</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="wellness">Wellness</SelectItem>
                      <SelectItem value="contact">Contact</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-position">Position</Label>
                  <Input
                    id="edit-position"
                    name="position"
                    type="number"
                    min="0"
                    value={formData.position}
                    onChange={handleNumberInputChange}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="edit-isActive"
                  checked={formData.isActive}
                  onCheckedChange={handleCheckboxChange}
                />
                <Label htmlFor="edit-isActive">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? "Updating..." : "Update"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the hero image "{selectedImage?.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleteMutation.isPending}>
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

export default withAdminAuth(HeroImagesManager);