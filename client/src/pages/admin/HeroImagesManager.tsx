import React, { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PlusCircle, Upload, Edit2, Trash2, Scissors, RotateCw, Square, Maximize, Monitor } from "lucide-react";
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
import { apiRequest, queryClient } from "@/lib/queryClient";
import { FormattedImage } from "@/components/ui/formatted-image";
import { HeroImage, InsertHeroImage } from "@shared/schema";
import { withAdminAuth } from "@/lib/adminAuth";
import { SimpleCropEditor } from '@/components/SimpleCropEditor';
import { PreUploadCropEditor } from '@/components/PreUploadCropEditor';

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
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedImageForCrop, setSelectedImageForCrop] = useState<HeroImage | null>(null);
  const [editingImage, setEditingImage] = useState<HeroImage | null>(null);
  const [imageToDelete, setImageToDelete] = useState<HeroImage | null>(null);
  const [showPreUploadCrop, setShowPreUploadCrop] = useState(false);
  const [preUploadImageUrl, setPreUploadImageUrl] = useState<string>("");
  const [showOrientationPreview, setShowOrientationPreview] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string>("");
  const [selectedOrientation, setSelectedOrientation] = useState<string>("original");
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
  const { data: heroImages = [], isLoading, refetch } = useQuery({
    queryKey: ['/api/hero-images', 'admin'],
    queryFn: async () => {
      const response = await fetch('/api/hero-images', {
        credentials: 'include',
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        }
      });
      if (!response.ok) throw new Error('Failed to fetch hero images');
      const data = await response.json();

      // Filter out any problematic images
      return data.filter(img => 
        img && 
        img.imageUrl && 
        !img.imageUrl.includes('FB_IMG_1621519563855.jpg')
      );
    },
    staleTime: 30000, // 30 seconds
    refetchOnWindowFocus: false
  });

  // Add mutation
  const addMutation = useMutation({
    mutationFn: async (data: InsertHeroImage) => {
      return apiRequest("POST", "/api/admin/hero-images", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images", 'admin'] });
      setIsAddDialogOpen(false);
      setShowPreUploadCrop(false);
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

  // Edit mutation
  const editMutation = useMutation({
    mutationFn: async (data: { id: number; updates: Partial<InsertHeroImage> }) => {
      return apiRequest("PUT", `/api/admin/hero-images/${data.id}`, data.updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images", 'admin'] });
      setIsEditDialogOpen(false);
      setEditingImage(null);
      resetForm();
      toast({
        title: "Success",
        description: "Hero image updated successfully",
      });
    },
    onError: (error) => {
      console.error("Error updating hero image:", error);
      toast({
        title: "Error",
        description: "Failed to update hero image",
        variant: "destructive",
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/admin/hero-images/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images", 'admin'] });
      setImageToDelete(null);
      toast({
        title: "Success",
        description: "Hero image deleted successfully",
      });
    },
    onError: (error) => {
      console.error("Error deleting hero image:", error);
      toast({
        title: "Error",
        description: "Failed to delete hero image",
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
    setPreUploadImageUrl("");
    setPreviewImageUrl("");
    setShowPreUploadCrop(false);
    setShowOrientationPreview(false);
    setSelectedOrientation("original");
  };

  const handleEdit = (image: HeroImage) => {
    setEditingImage(image);
    setFormData({
      title: image.title,
      imageUrl: image.imageUrl,
      page: image.page,
      position: image.position,
      isActive: image.isActive,
      description: image.description,
      altText: image.altText,
    });
    setIsEditDialogOpen(true);
  };

  const handleDelete = (image: HeroImage) => {
    setImageToDelete(image);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : name === "position" ? parseInt(value) || 0 : value,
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

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingImage) return;

    const updates: Partial<InsertHeroImage> = {
      title: formData.title,
      description: formData.description || null,
      altText: formData.altText || null,
      page: formData.page,
      position: formData.position,
      isActive: formData.isActive,
    };

    editMutation.mutate({ id: editingImage.id, updates });
  };

  const handlePreUploadCrop = () => {
    if (!selectedFile) {
      toast({
        title: "Error",
        description: "Please select an image file first",
        variant: "destructive",
      });
      return;
    }

    setShowPreUploadCrop(true);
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
                  queryClient.invalidateQueries({ queryKey: ["/api/hero-images", 'admin'] });
                  refetch();
                  toast({
                    title: "Refreshed",
                    description: "Hero images data has been refreshed",
                  });
                }}
              >
                Refresh
              </Button>
              <Button 
                variant="destructive" 
                onClick={async () => {
                  try {
                    const response = await fetch('/api/admin/hero-images/manual-cleanup', {
                      method: 'POST',
                      credentials: 'include'
                    });
                    const result = await response.json();

                    if (result.success) {
                      queryClient.invalidateQueries({ queryKey: ["/api/hero-images", 'admin'] });
                      refetch();
                      toast({
                        title: "Cleanup Complete",
                        description: `Removed ${result.cleanedCount} problematic images`,
                      });
                    } else {
                      toast({
                        title: "Cleanup Failed",
                        description: result.message,
                        variant: "destructive",
                      });
                    }
                  } catch (error) {
                    toast({
                      title: "Error",
                      description: "Failed to perform cleanup",
                      variant: "destructive",
                    });
                  }
                }}
              >
                Clean Up Issues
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
                      {image.imageUrl.includes('.mp4') || 
                         image.imageUrl.includes('.webm') || 
                         image.imageUrl.includes('.mov') ? (
                          <video
                            src={image.imageUrl}
                            className="w-full h-full object-cover"
                            muted
                            playsInline
                          />
                        ) : (
                          <FormattedImage
                            src={image.imageUrl}
                            alt={image.title}
                            className="w-full h-full object-cover"
                            fallbackSrc="/attached_assets/FB_IMG_1621519563855.jpg"
                          />
                        )}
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
                      <div className="mt-3 pt-3 border-t space-y-2">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(image)}
                            className="flex-1"
                          >
                            <Edit2 className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedImageForCrop(image)}
                            className="flex-1"
                          >
                            <Scissors className="h-3 w-3 mr-1" />
                            Crop
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(image)}
                          className="w-full"
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Delete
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
                        accept="image/jpeg,image/jpg,image/png,image/webp,video/mp4,video/webm,video/mov"
                        ref={fileInputRef}
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            // Increase size limit for videos (50MB)
                            const maxSize = file.type.startsWith('video/') ? 50 * 1024 * 1024 : 5 * 1024 * 1024;
                            if (file.size > maxSize) {
                              toast({
                                title: "File too large",
                                description: file.type.startsWith('video/') 
                                  ? "Please choose a video smaller than 50MB" 
                                  : "Please choose an image smaller than 5MB",
                                variant: "destructive",
                              });
                              return;
                            }

                            const validImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
                            const validVideoTypes = ['video/mp4', 'video/webm', 'video/mov'];
                            const validTypes = [...validImageTypes, ...validVideoTypes];
                            
                            if (!validTypes.includes(file.type)) {
                              toast({
                                title: "Invalid file type",
                                description: "Please choose a JPG, PNG, WebP image or MP4, WebM, MOV video",
                                variant: "destructive",
                              });
                              return;
                            }

                            setSelectedFile(file);
                            const previewUrl = URL.createObjectURL(file);
                            setPreviewImageUrl(previewUrl);
                            
                            // For images, show orientation preview
                            if (validImageTypes.includes(file.type)) {
                              setShowOrientationPreview(true);
                              setSelectedOrientation("original");
                            } else {
                              // For videos, directly set the form data
                              setFormData((prev) => ({ ...prev, imageUrl: previewUrl }));
                            }
                          }
                        }}
                      />
                    </div>
                    <p className="text-sm text-gray-500">
                      Supported formats: JPG, PNG, WebP (Max 5MB) • MP4, WebM, MOV videos (Max 50MB)
                    </p>
                  </div>
                </div>
              </div>

              {/* Dynamic Orientation Preview */}
              {showOrientationPreview && previewImageUrl && (
                <div className="grid gap-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-lg font-semibold">Choose Image Orientation</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowOrientationPreview(false);
                        setPreviewImageUrl("");
                        setSelectedFile(null);
                        if (fileInputRef.current) {
                          fileInputRef.current.value = "";
                        }
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {/* Original Orientation */}
                    <div 
                      className={`border-2 rounded-lg p-3 cursor-pointer transition-all ${
                        selectedOrientation === "original" 
                          ? "border-blue-500 bg-blue-50 shadow-md" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedOrientation("original")}
                    >
                      <div className="aspect-video bg-gray-100 rounded-md overflow-hidden mb-2">
                        <img
                          src={previewImageUrl}
                          alt="Original"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Monitor className="h-4 w-4" />
                          <span className="text-sm font-medium">Original</span>
                        </div>
                        <p className="text-xs text-gray-500">Keep as uploaded</p>
                      </div>
                    </div>

                    {/* Landscape Orientation */}
                    <div 
                      className={`border-2 rounded-lg p-3 cursor-pointer transition-all ${
                        selectedOrientation === "landscape" 
                          ? "border-blue-500 bg-blue-50 shadow-md" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedOrientation("landscape")}
                    >
                      <div className="aspect-video bg-gray-100 rounded-md overflow-hidden mb-2">
                        <img
                          src={previewImageUrl}
                          alt="Landscape"
                          className="w-full h-full object-cover transform scale-110"
                          style={{ objectPosition: "center center" }}
                        />
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Maximize className="h-4 w-4" />
                          <span className="text-sm font-medium">Landscape</span>
                        </div>
                        <p className="text-xs text-gray-500">Wide format</p>
                      </div>
                    </div>

                    {/* Portrait Orientation */}
                    <div 
                      className={`border-2 rounded-lg p-3 cursor-pointer transition-all ${
                        selectedOrientation === "portrait" 
                          ? "border-blue-500 bg-blue-50 shadow-md" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedOrientation("portrait")}
                    >
                      <div className="aspect-[3/4] bg-gray-100 rounded-md overflow-hidden mb-2">
                        <img
                          src={previewImageUrl}
                          alt="Portrait"
                          className="w-full h-full object-cover"
                          style={{ objectPosition: "center center" }}
                        />
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Square className="h-4 w-4 transform rotate-90" />
                          <span className="text-sm font-medium">Portrait</span>
                        </div>
                        <p className="text-xs text-gray-500">Tall format</p>
                      </div>
                    </div>

                    {/* Square Orientation */}
                    <div 
                      className={`border-2 rounded-lg p-3 cursor-pointer transition-all ${
                        selectedOrientation === "square" 
                          ? "border-blue-500 bg-blue-50 shadow-md" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedOrientation("square")}
                    >
                      <div className="aspect-square bg-gray-100 rounded-md overflow-hidden mb-2">
                        <img
                          src={previewImageUrl}
                          alt="Square"
                          className="w-full h-full object-cover"
                          style={{ objectPosition: "center center" }}
                        />
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Square className="h-4 w-4" />
                          <span className="text-sm font-medium">Square</span>
                        </div>
                        <p className="text-xs text-gray-500">1:1 ratio</p>
                      </div>
                    </div>

                    {/* Rotated Orientation */}
                    <div 
                      className={`border-2 rounded-lg p-3 cursor-pointer transition-all ${
                        selectedOrientation === "rotated" 
                          ? "border-blue-500 bg-blue-50 shadow-md" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedOrientation("rotated")}
                    >
                      <div className="aspect-video bg-gray-100 rounded-md overflow-hidden mb-2">
                        <img
                          src={previewImageUrl}
                          alt="Rotated"
                          className="w-full h-full object-cover transform rotate-90"
                        />
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <RotateCw className="h-4 w-4" />
                          <span className="text-sm font-medium">Rotated</span>
                        </div>
                        <p className="text-xs text-gray-500">90° clockwise</p>
                      </div>
                    </div>

                    {/* Custom Crop Option */}
                    <div 
                      className={`border-2 rounded-lg p-3 cursor-pointer transition-all ${
                        selectedOrientation === "custom" 
                          ? "border-blue-500 bg-blue-50 shadow-md" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedOrientation("custom")}
                    >
                      <div className="aspect-video bg-gray-100 rounded-md overflow-hidden mb-2 relative">
                        <img
                          src={previewImageUrl}
                          alt="Custom"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 border-2 border-dashed border-blue-400 m-2"></div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Scissors className="h-4 w-4" />
                          <span className="text-sm font-medium">Custom</span>
                        </div>
                        <p className="text-xs text-gray-500">Manual crop</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button
                      type="button"
                      className="flex-1"
                      onClick={() => {
                        // Apply the selected orientation and proceed
                        setFormData((prev) => ({ ...prev, imageUrl: previewImageUrl }));
                        setShowOrientationPreview(false);
                        
                        toast({
                          title: "Orientation Selected",
                          description: `${selectedOrientation.charAt(0).toUpperCase() + selectedOrientation.slice(1)} orientation applied`,
                        });
                      }}
                    >
                      Apply {selectedOrientation.charAt(0).toUpperCase() + selectedOrientation.slice(1)} Orientation
                    </Button>
                  </div>
                </div>
              )}

              {/* Preview image/video if selected and orientation confirmed */}
              {formData.imageUrl && !showOrientationPreview && (
                <div className="grid gap-2">
                  <Label>{selectedFile?.type.startsWith('video/') ? 'Video Preview' : 'Image Preview'}</Label>
                  <div className="w-full h-48 border border-gray-200 rounded-lg overflow-hidden">
                    {selectedFile?.type.startsWith('video/') ? (
                      <video
                        src={formData.imageUrl}
                        className="w-full h-full object-cover"
                        controls
                        muted
                        playsInline
                      />
                    ) : (
                      <div className="relative w-full h-full">
                        <img
                          src={formData.imageUrl}
                          alt="Preview"
                          className={`w-full h-full object-cover ${
                            selectedOrientation === "rotated" ? "transform rotate-90" : ""
                          }`}
                        />
                        <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                          {selectedOrientation.charAt(0).toUpperCase() + selectedOrientation.slice(1)}
                        </div>
                      </div>
                    )}
                  </div>
                  {!selectedFile?.type.startsWith('video/') && (
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowOrientationPreview(true);
                          setFormData((prev) => ({ ...prev, imageUrl: "" }));
                        }}
                        className="flex-1"
                      >
                        <RotateCw className="mr-2 h-4 w-4" />
                        Change Orientation
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handlePreUploadCrop}
                        className="flex-1"
                      >
                        <Scissors className="mr-2 h-4 w-4" />
                        Crop Image
                      </Button>
                    </div>
                  )}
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

      {/* Edit Hero Image Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Hero Image</DialogTitle>
            <DialogDescription>Update the hero image details.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditSubmit}>
            <div className="grid gap-6 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-title">Title *</Label>
                <Input
                  id="edit-title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter a descriptive title for the image"
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-description">Description (Optional)</Label>
                <Input
                  id="edit-description"
                  name="description"
                  value={formData.description || ""}
                  onChange={handleInputChange}
                  placeholder="Brief description of the image"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-page">Page</Label>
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
                <Label htmlFor="edit-position">Position</Label>
                <Input
                  id="edit-position"
                  name="position"
                  type="number"
                  value={formData.position}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="edit-isActive"
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: !!checked }))}
                />
                <Label htmlFor="edit-isActive">Active (visible on website)</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={editMutation.isPending}>
                {editMutation.isPending ? "Updating..." : "Update Image"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!imageToDelete} onOpenChange={(open) => !open && setImageToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Hero Image</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{imageToDelete?.title}"? This action cannot be undone and will permanently remove the image from the server.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => imageToDelete && deleteMutation.mutate(imageToDelete.id)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Pre-Upload Manual Crop Dialog */}
      <Dialog open={showPreUploadCrop} onOpenChange={setShowPreUploadCrop}>
        <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
          {selectedFile && (
            <PreUploadCropEditor
              imageFile={selectedFile}
              onCropComplete={(croppedFile) => {
                setSelectedFile(croppedFile);
                const newPreviewUrl = URL.createObjectURL(croppedFile);
                setFormData(prev => ({ ...prev, imageUrl: newPreviewUrl }));
                setShowPreUploadCrop(false);
                toast({
                  title: "Image cropped successfully",
                  description: "Your cropped image is ready to upload",
                });
              }}
              onCancel={() => {
                setShowPreUploadCrop(false);
              }}
            />
          )}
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
            <SimpleCropEditor
              heroImage={selectedImageForCrop}
              onImageUpdated={(updatedImage) => {
                queryClient.invalidateQueries({ queryKey: ["/api/hero-images", 'admin'] });
                setSelectedImageForCrop(null);
                refetch();
              }}
              onCancel={() => setSelectedImageForCrop(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

export default withAdminAuth(HeroImagesManager);