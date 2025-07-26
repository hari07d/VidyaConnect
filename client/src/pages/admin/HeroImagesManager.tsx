import React, { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PlusCircle, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { apiRequest, queryClient } from "@/lib/queryClient";
import { FormattedImage } from "@/components/ui/formatted-image";
import { HeroImage, InsertHeroImage } from "@shared/schema";
import { withAdminAuth } from "@/lib/adminAuth";
import { ManualCropEditor } from "@/components/ManualCropEditor";

type HeroImageFormData = {
  title: string;
  imageUrl: string;
  page: string;
  position: number;
  isActive: boolean;
  description: string | null;
  altText: string | null;
};

function HeroImagesManager() {
  const { toast } = useToast();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedImageForCrop, setSelectedImageForCrop] = useState<HeroImage | null>(null);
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

  // Upload file function
  const uploadFile = async (file: File): Promise<string> => {
    try {
      const timestamp = new Date().getTime();
      const filename = `${timestamp}_${file.name}`;
      const formData = new FormData();
      formData.append('file', file, filename);

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to upload file');
      }

      const data = await response.json();
      if (data.url && !data.url.startsWith('blob:')) {
        return data.url;
      } else {
        throw new Error('Invalid file URL returned from server');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  };

  // Fetch hero images
  const { data: heroImages = [], isLoading, refetch } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images"],
    queryFn: async () => {
      const res = await fetch("/api/hero-images");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      return res.json();
    },
  });

  // Add mutation
  const addMutation = useMutation({
    mutationFn: async (data: InsertHeroImage) => {
      return apiRequest("/api/admin/hero-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
      setIsAddDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Hero image added successfully",
      });
    },
    onError: (error) => {
      console.error("Error adding hero image:", error);
      toast({
        title: "Error",
        description: "Failed to add hero image",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      title: "",
      imageUrl: "",
      page: "home",
      position: 0,
      isActive: true,
      description: null,
      altText: null,
    });
    setSelectedFile(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFile) {
      toast({
        title: "Error",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    try {
      const uploadedUrl = await uploadFile(selectedFile);
      
      const imageData: InsertHeroImage = {
        title: formData.title,
        description: formData.description || null,
        imageUrl: uploadedUrl,
        altText: formData.altText || null,
        page: formData.page,
        position: formData.position,
        isActive: formData.isActive,
      };

      addMutation.mutate(imageData);
    } catch (error) {
      console.error('Error in form submission:', error);
      toast({
        title: "Error",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="container mx-auto p-4">
          <div className="text-center py-12">
            <div className="text-lg">Loading hero images...</div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="container mx-auto p-4 space-y-6">
        {/* Header Section */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Hero Images Management</CardTitle>
              <CardDescription>
                Manage hero images for different pages. Total: {heroImages.length} images
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Hero Image
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
                  refetch();
                  toast({
                    title: "Refreshed",
                    description: "Hero images data has been refreshed",
                  });
                }}
              >
                Refresh
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {heroImages.length > 0 ? (
            heroImages.map((image) => (
              <Card key={image.id} className={`${!image.isActive ? 'opacity-60' : ''}`}>
                <CardContent className="p-4">
                  <div className="space-y-4">
                    <div className="relative h-48 w-full rounded-lg overflow-hidden bg-gray-100">
                      <FormattedImage
                        src={image.imageUrl}
                        alt={image.title}
                        className="w-full h-full object-cover"
                        fallbackSrc="/attached_assets/FB_IMG_1621519563855.jpg"
                      />
                      {!image.isActive && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <span className="text-white font-medium">Inactive</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{image.title}</h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex justify-between">
                          <span>Page:</span>
                          <span className="capitalize font-medium">{image.page}</span>
                        </div>
                        {image.description && (
                          <div className="text-xs text-gray-500 mt-2 line-clamp-2">
                            {image.description}
                          </div>
                        )}
                        <div className="text-xs text-gray-400 mt-2">
                          Added: {new Date(image.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedImageForCrop(image)}
                          className="w-full"
                        >
                          Manual Crop
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="text-lg font-medium text-gray-900 mb-2">No hero images found</div>
              <p className="text-gray-500 mb-4">Get started by adding your first hero image.</p>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Hero Image
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Add Hero Image Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Hero Image</DialogTitle>
            <DialogDescription>Add a new hero image to display on the website.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddSubmit}>
            <div className="grid gap-6 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter a descriptive title for the image"
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Input
                  id="description"
                  name="description"
                  value={formData.description || ""}
                  onChange={handleInputChange}
                  placeholder="Brief description of the image"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="imageUpload">Image Upload *</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-gray-400 transition-colors">
                  <div className="text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <div className="mb-4">
                      <Label htmlFor="imageUpload" className="cursor-pointer">
                        <span className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors">
                          Choose Image
                        </span>
                      </Label>
                      <Input
                        id="imageUpload"
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/webp"
                        ref={fileInputRef}
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (file.size > 5 * 1024 * 1024) {
                              toast({
                                title: "File too large",
                                description: "Please choose an image smaller than 5MB",
                                variant: "destructive",
                              });
                              return;
                            }

                            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
                            if (!validTypes.includes(file.type)) {
                              toast({
                                title: "Invalid file type",
                                description: "Please choose a JPG, PNG, or WebP image",
                                variant: "destructive",
                              });
                              return;
                            }

                            setSelectedFile(file);
                            const previewUrl = URL.createObjectURL(file);
                            setFormData((prev) => ({ ...prev, imageUrl: previewUrl }));
                          }
                        }}
                      />
                    </div>
                    <p className="text-sm text-gray-500">
                      Supported formats: JPG, PNG, WebP (Max 5MB)
                    </p>
                  </div>
                </div>
              </div>

              {/* Preview image if selected */}
              {formData.imageUrl && (
                <div className="grid gap-2">
                  <Label>Image Preview</Label>
                  <div className="w-full h-48 border border-gray-200 rounded-lg overflow-hidden">
                    <FormattedImage
                      src={formData.imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      fallbackSrc="/attached_assets/FB_IMG_1621519563855.jpg"
                    />
                  </div>
                </div>
              )}

              <div className="grid gap-2">
                <Label htmlFor="page">Page</Label>
                <Select value={formData.page} onValueChange={(value) => setFormData(prev => ({ ...prev, page: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select page" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">Home</SelectItem>
                    <SelectItem value="about">About</SelectItem>
                    <SelectItem value="services">Services</SelectItem>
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
                  value={formData.position}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: !!checked }))}
                />
                <Label htmlFor="isActive">Active (visible on website)</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={addMutation.isPending}>
                {addMutation.isPending ? "Adding..." : "Add Image"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Manual Crop Editor Dialog */}
      <Dialog open={!!selectedImageForCrop} onOpenChange={(open) => !open && setSelectedImageForCrop(null)}>
        <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Manual Photo Cropping</DialogTitle>
            <DialogDescription>
              Crop and adjust the selected hero image manually with precise control.
            </DialogDescription>
          </DialogHeader>
          {selectedImageForCrop && (
            <ManualCropEditor
              heroImage={selectedImageForCrop}
              onImageUpdated={(updatedImage) => {
                queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
                setSelectedImageForCrop(null);
                refetch();
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

export default withAdminAuth(HeroImagesManager);