import React, { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Pencil, Trash2, PlusCircle, Image as ImageIcon, CheckCircle2, XCircle, Upload, Sparkles } from "lucide-react";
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
import { IntelligentCropManager } from "@/components/IntelligentCropManager";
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
  const [isCropDialogOpen, setIsCropDialogOpen] = useState(false);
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
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to upload file');
      }

      const data = await response.json();
      console.log('File upload successful, server returned URL:', data.url);

      // Ensure we return a proper file path, not a blob URL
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

  // Fetch all hero images with deduplication
  const { data: heroImagesRaw = [], isLoading, refetch } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images"],
    queryFn: async () => {
      const res = await fetch("/api/hero-images");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      return res.json();
    },
  });

  // Deduplicate hero images by ID to prevent any visual duplicates
  const heroImages = React.useMemo(() => {
    const uniqueImages = new Map<number, HeroImage>();
    heroImagesRaw.forEach(image => {
      if (!uniqueImages.has(image.id)) {
        uniqueImages.set(image.id, image);
      }
    });
    return Array.from(uniqueImages.values());
  }, [heroImagesRaw]);

  // Create mutation
  const createMutation = useMutation({
    mutationFn: async (data: InsertHeroImage) => {
      const res = await apiRequest("POST", "/api/admin/hero-images", data);
      return await res.json();
    },
    onSuccess: () => {
      console.log("✓ Hero image created successfully - clearing all caches");

      // Clear all possible query cache variations
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
      queryClient.invalidateQueries({ queryKey: ["hero-images"] });
      queryClient.invalidateQueries({ queryKey: ["hero-images", "home"] });

      // Force immediate refetch
      queryClient.refetchQueries({ queryKey: ["/api/hero-images"] });
      queryClient.refetchQueries({ queryKey: ["hero-images"] });
      queryClient.refetchQueries({ queryKey: ["hero-images", "home"] });

      // Clear browser cache by forcing no-cache headers on next request
      queryClient.setQueryData(["hero-images", "home"], undefined);

      toast({
        title: "Success",
        description: "Hero image created successfully. The homepage will show the new image immediately.",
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
      console.log("✓ Hero image updated successfully - clearing all caches");

      // Clear all possible query cache variations
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
      queryClient.invalidateQueries({ queryKey: ["hero-images"] });
      queryClient.invalidateQueries({ queryKey: ["hero-images", "home"] });

      // Force immediate refetch
      queryClient.refetchQueries({ queryKey: ["/api/hero-images"] });
      queryClient.refetchQueries({ queryKey: ["hero-images"] });
      queryClient.refetchQueries({ queryKey: ["hero-images", "home"] });

      // Clear browser cache
      queryClient.setQueryData(["hero-images", "home"], undefined);

      toast({
        title: "Success",
        description: "Hero image updated successfully. Changes are visible immediately.",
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
      console.log("✓ Hero image deleted successfully - clearing all caches");

      // Clear all possible query cache variations
      queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
      queryClient.invalidateQueries({ queryKey: ["hero-images"] });
      queryClient.invalidateQueries({ queryKey: ["hero-images", "home"] });

      // Force immediate refetch
      queryClient.refetchQueries({ queryKey: ["/api/hero-images"] });
      queryClient.refetchQueries({ queryKey: ["hero-images"] });
      queryClient.refetchQueries({ queryKey: ["hero-images", "home"] });

      // Clear browser cache
      queryClient.setQueryData(["hero-images", "home"], undefined);

      toast({
        title: "Success",
        description: "Hero image deleted successfully. Changes are visible immediately.",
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

    if (!selectedFile) {
      toast({
        title: "Error",
        description: "Please select an image file to upload",
        variant: "destructive",
      });
      return;
    }

    try {
      // Upload the file to the server first
      const imageUrl = await uploadFile(selectedFile);
      console.log('File uploaded successfully:', imageUrl);

      // Convert form data to InsertHeroImage format - ensure we use the server URL, not blob URL
      const heroImageData: InsertHeroImage = {
        title: formData.title,
        description: formData.description || null,
        imageUrl: imageUrl, // This should be the server path like /attached_assets/filename.jpg
        altText: formData.altText || null,
        page: formData.page || 'home',
        position: formData.position || 0,
        isActive: formData.isActive !== undefined ? formData.isActive : true,
      };

      console.log('Submitting hero image data:', heroImageData);
      createMutation.mutate(heroImageData);
    } catch (error) {
      console.error('Error in handleAddSubmit:', error);
      toast({
        title: "Error",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedImage) return;

    if (!formData.title) {
      toast({
        title: "Error",
        description: "Please enter a title for the hero image",
        variant: "destructive",
      });
      return;
    }

    try {
      // If a file was selected, upload it first
      let imageUrl = formData.imageUrl;
      if (selectedFile) {
        try {
          imageUrl = await uploadFile(selectedFile);
          console.log('File uploaded successfully:', imageUrl);
        } catch (error) {
          console.error('Error uploading file:', error);
          toast({
            title: "Error",
            description: "Failed to upload new image file. Please try again.",
            variant: "destructive",
          });
          return;
        }
      }

      // Convert form data to InsertHeroImage format
      const heroImageData: InsertHeroImage = {
        title: formData.title,
        description: formData.description || null,
        imageUrl: imageUrl,
        altText: formData.altText || null,
        page: formData.page || 'home',
        position: formData.position || 0,
        isActive: formData.isActive !== undefined ? formData.isActive : true,
      };

      console.log('Updating hero image with data:', heroImageData);
      updateMutation.mutate({ id: selectedImage.id, data: heroImageData });
    } catch (error) {
      console.error('Error in handleEditSubmit:', error);
      toast({
        title: "Error",
        description: "Failed to upload image. Please try again.",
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

  const openCropDialog = (image: HeroImage) => {
    setSelectedImage(image);
    setIsCropDialogOpen(true);
  };



  const [selectedImages, setSelectedImages] = useState<number[]>([]);
  const [bulkAction, setBulkAction] = useState<string>("");
  const [filterPage, setFilterPage] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("position");

  const filteredImages = heroImages.filter(image => 
    filterPage === "all" || image.page === filterPage
  ).sort((a, b) => {
    switch (sortBy) {
      case "position":
        return a.position - b.position;
      case "title":
        return a.title.localeCompare(b.title);
      case "page":
        return a.page.localeCompare(b.page);
      case "date":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      default:
        return 0;
    }
  });

  const handleBulkAction = async () => {
    if (!bulkAction || selectedImages.length === 0) return;

    try {
      if (bulkAction === "delete") {
        await Promise.all(selectedImages.map(id => 
          apiRequest("DELETE", `/api/admin/hero-images/${id}`)
        ));
        toast({
          title: "Success",
          description: `Deleted ${selectedImages.length} images`,
        });
      } else if (bulkAction === "activate") {
        await Promise.all(selectedImages.map(id => 
          apiRequest("PUT", `/api/admin/hero-images/${id}`, { isActive: true })
        ));
        toast({
          title: "Success",
          description: `Activated ${selectedImages.length} images`,
        });
      } else if (bulkAction === "deactivate") {
        await Promise.all(selectedImages.map(id => 
          apiRequest("PUT", `/api/admin/hero-images/${id}`, { isActive: false })
        ));
        toast({
          title: "Success",
          description: `Deactivated ${selectedImages.length} images`,
        });
      }

      queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
      setSelectedImages([]);
      setBulkAction("");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to perform bulk action",
        variant: "destructive",
      });
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        toast({
          title: "Invalid File Type",
          description: "Please select a valid image file (JPEG, PNG, GIF, or WebP)",
          variant: "destructive",
        });
        return;
      }

      // Validate file size (max 10MB)
      const maxSize = 10 * 1024 * 1024; // 10MB in bytes
      if (file.size > maxSize) {
        toast({
          title: "File Too Large",
          description: "Please select an image smaller than 10MB",
          variant: "destructive",
        });
        return;
      }

      // Generate a unique filename to prevent conflicts
      const timestamp = Date.now();
      const fileExtension = file.name.split('.').pop();
      const uniqueFilename = `${timestamp}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;

      // Create a new file with the unique name
      const renamedFile = new File([file], uniqueFilename, { type: file.type });

      setSelectedFile(renamedFile);

      // Create preview URL for display (this is temporary and only for preview)
      const previewUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, imageUrl: previewUrl }));

      console.log("File selected for upload:", {
        originalName: file.name,
        uniqueName: uniqueFilename,
        size: file.size,
        type: file.type,
        previewUrl
      });
    }
  };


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
              <Button 
                variant="outline" 
                onClick={async () => {
                  try {
                    const res = await fetch('/api/admin/hero-images/database-cleanup', {
                      method: 'POST',
                      credentials: 'include'
                    });
                    const data = await res.json();
                    console.log('Database cleanup result:', data);
                    toast({
                      title: "Database Cleanup Complete",
                      description: data.message,
                    });
                    queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
                  } catch (error) {
                    console.error('Error cleaning database:', error);
                    toast({
                      title: "Error",
                      description: "Failed to clean up database",
                      variant: "destructive",
                    });
                  }
                }}
              >
                Database Cleanup
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Filters and Controls */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium">Filter by Page:</label>
                  <select 
                    value={filterPage} 
                    onChange={(e) => setFilterPage(e.target.value)}
                    className="px-3 py-1 border rounded-md text-sm"
                  >
                    <option value="all">All Pages</option>
                    <option value="home">Home</option>
                    <option value="temple">Temple</option>
                    <option value="seva">Seva</option>
                    <option value="education">Education</option>
                    <option value="wellness">Wellness</option>
                    <option value="contact">Contact</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium">Sort by:</label>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-1 border rounded-md text-sm"
                  >
                    <option value="position">Position</option>
                    <option value="title">Title</option>
                    <option value="page">Page</option>
                    <option value="date">Date Added</option>
                  </select>
                </div>
              </div>

              {selectedImages.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">
                    {selectedImages.length} selected
                  </span>
                  <select 
                    value={bulkAction} 
                    onChange={(e) => setBulkAction(e.target.value)}
                    className="px-3 py-1 border rounded-md text-sm"
                  >
                    <option value="">Bulk Actions</option>
                    <option value="activate">Activate</option>
                    <option value="deactivate">Deactivate</option>
                    <option value="delete">Delete</option>
                  </select>
                  <Button 
                    size="sm" 
                    onClick={handleBulkAction}
                    disabled={!bulkAction}
                  >
                    Apply
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="aspect-video bg-gray-300 rounded-t-lg"></div>
                <CardContent className="p-4">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))
          ) : filteredImages.length > 0 ? (
            filteredImages.map((image) => (
              <Card key={image.id} className="group hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <FormattedImage
                      src={image.imageUrl}
                      alt={image.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  {/* Selection Checkbox */}
                  <div className="absolute top-2 left-2">
                    <input
                      type="checkbox"
                      checked={selectedImages.includes(image.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedImages([...selectedImages, image.id]);
                        } else {
                          setSelectedImages(selectedImages.filter(id => id !== image.id));
                        }
                      }}
                      className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded"
                    />
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      image.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {image.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  {/* Position Badge */}
                  <div className="absolute bottom-2 left-2">
                    <span className="bg-black/70 text-white px-2 py-1 rounded text-xs">
                      Pos: {image.position}
                    </span>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg truncate">{image.title}</h3>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="ml-2">
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openEditDialog(image)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openCropDialog(image)}>
                          <Sparkles className="mr-2 h-4 w-4" />
                          Smart Crop
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openDeleteDialog(image)}>
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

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
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No hero images found</h3>
              <p className="text-gray-500 mb-4">
                {filterPage !== "all" 
                  ? `No images found for the ${filterPage} page.`
                  : "Get started by adding your first hero image."
                }
              </p>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Hero Image
              </Button>
            </div>
          )}
        </div>

        {/* Statistics */}
        {heroImages.length > 0 && (
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{heroImages.length}</div>
                  <div className="text-sm text-gray-600">Total Images</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {heroImages.filter(img => img.isActive).length}
                  </div>
                  <div className="text-sm text-gray-600">Active Images</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">
                    {new Set(heroImages.map(img => img.page)).size}
                  </div>
                  <div className="text-sm text-gray-600">Pages Covered</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">
                    {heroImages.filter(img => !img.isActive).length}
                  </div>
                  <div className="text-sm text-gray-600">Inactive Images</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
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
                            // Validate file size (max 5MB)
                            if (file.size > 5 * 1024 * 1024) {
                              toast({
                                title: "File too large",
                                description: "Please choose an image smaller than 5MB",
                                variant: "destructive",
                              });
                              return;
                            }

                            // Validate file type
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
                            // Don't store blob URL in formData - it will be set after upload
                            // Only create preview URL for display
                            const previewUrl = URL.createObjectURL(file);
                            setFormData((prev) => ({ ...prev, imageUrl: previewUrl }));
                          }
                        }}
                      />
                    </div>
                    <p className="text-sm text-gray-500">
                      Supported formats: JPG, PNG, WebP (Max 5MB)
                    </p>```text

                  </div>
                </div>

                {formData.imageUrl && (
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-2">Preview:</p>
                    <div className="relative h-48 w-full overflow-hidden rounded-lg border">
                      <FormattedImage 
                        src={formData.imageUrl} 
                        alt="Preview" 
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {selectedFile && (
                      <div className="mt-2 text-sm text-gray-600">
                        <p>File: {selectedFile.name}</p>
                        <p>Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="altText">Alt Text (Optional)</Label>
                <Input
                  id="altText"
                  name="altText"
                  value={formData.altText || ""}
                  onChange={handleInputChange}
                  placeholder="Alternative text for accessibility"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="page">Target Page *</Label>
                  <Select value={formData.page} onValueChange={(value) => handleSelectChange("page", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a page" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">🏠 Home</SelectItem>
                      <SelectItem value="temple">🕉️ Temple</SelectItem>
                      <SelectItem value="seva">🙏 Seva</SelectItem>
                      <SelectItem value="education">📚 Education</SelectItem>
                      <SelectItem value="wellness">💆 Wellness</SelectItem>
                      <SelectItem value="contact">📞 Contact</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="position">Display Position</Label>
                  <Input
                    id="position"
                    name="position"
                    type="number"
                    min="0"
                    max="99"
                    value={formData.position}
                    onChange={handleNumberInputChange}
                    placeholder="0"
                  />
                  <p className="text-xs text-gray-500">Lower numbers appear first</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  checked={formData.isActive}
                  onCheckedChange={handleCheckboxChange}
                />
                <Label htmlFor="isActive">Active (visible on website)</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => {
                setIsAddDialogOpen(false);
                resetForm();
              }}>
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending || !formData.title || !selectedFile}>
                {createMutation.isPending ? "Creating..." : "Create Hero Image"}
              </Button>
            </DialogFooter>
          </form></DialogContent>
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
                        handleFileSelect(e);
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

      {/* Intelligent Cropping Dialog */}
      <Dialog open={isCropDialogOpen} onOpenChange={setIsCropDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              Intelligent Image Cropping
            </DialogTitle>
            <DialogDescription>
              AI-powered image analysis and cropping suggestions for optimal visual composition
            </DialogDescription>
          </DialogHeader>
          
          {selectedImage && (
            <IntelligentCropManager 
              heroImage={selectedImage}
              onImageUpdated={(updatedImage) => {
                setSelectedImage(updatedImage);
                // Refresh the hero images list
                queryClient.invalidateQueries({ queryKey: ["/api/hero-images"] });
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

export default withAdminAuth(HeroImagesManager);