import React, { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  PlusCircle, 
  Upload, 
  Edit2, 
  Trash2, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Eye, 
  Calendar,
  Tag,
  Image as ImageIcon,
  Monitor,
  Smartphone,
  Tablet,
  Camera,
  Square,
  Maximize
} from "lucide-react";
import type { GalleryItem, InsertGalleryItem } from "@shared/schema";
import { LotusSpinner } from "@/components/ui/spiritual-spinner";

export default function GalleryManager() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // State management
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewImageUrl, setPreviewImageUrl] = useState<string>("");
  const [showAspectRatioSelector, setShowAspectRatioSelector] = useState(false);
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<string>("16:9");

  // Form data
  const [formData, setFormData] = useState<InsertGalleryItem>({
    title: "",
    description: "",
    imageUrl: "",
    category: ""
  });

  // Aspect ratio definitions
  const aspectRatios = [
    { name: "16:9", label: "Widescreen", ratio: 16/9, icon: Monitor, description: "Standard HD/4K display" },
    { name: "4:3", label: "Traditional", ratio: 4/3, icon: Camera, description: "Classic photo format" },
    { name: "1:1", label: "Square", ratio: 1, icon: Square, description: "Instagram/social media" },
    { name: "3:2", label: "Photography", ratio: 3/2, icon: Camera, description: "DSLR standard" },
    { name: "9:16", label: "Portrait", ratio: 9/16, icon: Smartphone, description: "Mobile/stories format" },
    { name: "4:5", label: "Portrait+", ratio: 4/5, icon: Tablet, description: "Instagram portrait" },
    { name: "21:9", label: "Cinematic", ratio: 21/9, icon: Maximize, description: "Ultra-wide format" },
    { name: "2:3", label: "Book", ratio: 2/3, icon: Tablet, description: "Magazine/book format" }
  ];

  // Gallery categories
  const categories = [
    { value: "festivals", label: "Festivals", color: "bg-orange-100 text-orange-800" },
    { value: "deities", label: "Deities", color: "bg-purple-100 text-purple-800" },
    { value: "rituals", label: "Rituals & Pujas", color: "bg-blue-100 text-blue-800" },
    { value: "architecture", label: "Temple Architecture", color: "bg-green-100 text-green-800" },
    { value: "events", label: "Special Events", color: "bg-yellow-100 text-yellow-800" },
    { value: "devotees", label: "Devotee Activities", color: "bg-pink-100 text-pink-800" },
    { value: "cultural", label: "Cultural Programs", color: "bg-indigo-100 text-indigo-800" },
    { value: "historical", label: "Historical", color: "bg-gray-100 text-gray-800" }
  ];

  // Fetch gallery items
  const { data: galleryItems = [], isLoading } = useQuery({
    queryKey: ['/api/gallery'],
    queryFn: () => fetch('/api/gallery').then(res => res.json()) as Promise<GalleryItem[]>
  });

  // Upload file mutation
  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      
      return response.json();
    },
  });

  // Create gallery item mutation
  const createMutation = useMutation({
    mutationFn: (data: InsertGalleryItem) => apiRequest('/api/admin/gallery', 'POST', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/gallery'] });
      setIsCreateDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Gallery item created successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create gallery item",
        variant: "destructive",
      });
    },
  });

  // Delete gallery item mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/admin/gallery/${id}`, 'DELETE'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/gallery'] });
      setIsDeleteDialogOpen(false);
      setSelectedItem(null);
      toast({
        title: "Success",
        description: "Gallery item deleted successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete gallery item",
        variant: "destructive",
      });
    },
  });

  // Handle file selection
  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!validImageTypes.includes(file.type)) {
      toast({
        title: "Invalid File Type",
        description: "Please select a valid image file (JPEG, PNG, GIF, or WebP)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select an image smaller than 10MB",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
    const previewUrl = URL.createObjectURL(file);
    setPreviewImageUrl(previewUrl);
    setShowAspectRatioSelector(true);
    setSelectedAspectRatio("16:9");
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.imageUrl) {
      toast({
        title: "Missing Image",
        description: "Please select and configure an image",
        variant: "destructive",
      });
      return;
    }

    createMutation.mutate(formData);
  };

  // Apply aspect ratio and upload
  const handleApplyAspectRatio = async () => {
    if (!selectedFile) return;

    try {
      const uploadResult = await uploadMutation.mutateAsync(selectedFile);
      setFormData(prev => ({ ...prev, imageUrl: uploadResult.url }));
      setShowAspectRatioSelector(false);
      
      toast({
        title: "Image Uploaded",
        description: `${selectedAspectRatio} format applied successfully`,
      });
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload image",
        variant: "destructive",
      });
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      imageUrl: "",
      category: ""
    });
    setSelectedFile(null);
    setPreviewImageUrl("");
    setShowAspectRatioSelector(false);
    setSelectedAspectRatio("16:9");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Filter gallery items
  const filteredItems = galleryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Get category info
  const getCategoryInfo = (category: string) => {
    return categories.find(cat => cat.value === category) || { 
      value: category, 
      label: category, 
      color: "bg-gray-100 text-gray-800" 
    };
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Gallery Management</h1>
            <p className="text-gray-500 mt-1">Manage temple gallery images with categories and visual organization</p>
          </div>
          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="flex items-center gap-2"
          >
            <PlusCircle className="h-4 w-4" />
            Add Image
          </Button>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search gallery items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Gallery Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5" />
              Gallery ({filteredItems.length} items)
            </CardTitle>
            <CardDescription>
              Visual organization of temple gallery images by categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-lg font-medium text-gray-900">No gallery items found</p>
                <p className="text-gray-500">
                  {searchTerm || categoryFilter !== "all" 
                    ? "Try adjusting your search or filter criteria" 
                    : "Add your first gallery item to get started"}
                </p>
              </div>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-4"
              }>
                {filteredItems.map((item) => {
                  const categoryInfo = getCategoryInfo(item.category);
                  
                  return viewMode === 'grid' ? (
                    <div key={item.id} className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-[4/3] bg-gray-100">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 truncate">{item.title}</h3>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedItem(item);
                                setIsEditDialogOpen(true);
                              }}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedItem(item);
                                setIsDeleteDialogOpen(true);
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        {item.description && (
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                        )}
                        <div className="flex items-center justify-between">
                          <Badge className={categoryInfo.color}>
                            {categoryInfo.label}
                          </Badge>
                          <div className="flex items-center text-xs text-gray-500">
                            <Calendar className="h-3 w-3 mr-1" />
                            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Unknown'}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        {item.description && (
                          <p className="text-sm text-gray-600 mt-1 truncate">{item.description}</p>
                        )}
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={categoryInfo.color}>
                            {categoryInfo.label}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Unknown'}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedItem(item);
                            setIsEditDialogOpen(true);
                          }}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedItem(item);
                            setIsDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Create Dialog */}
        {isCreateDialogOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-semibold mb-4">Add New Gallery Item</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Image Upload */}
                <div className="grid gap-2">
                  <Label>Image</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    {!showAspectRatioSelector && !formData.imageUrl && (
                      <div className="text-center">
                        <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600 mb-2">Upload an image for the gallery</p>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          Choose File
                        </Button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileSelect}
                          className="hidden"
                        />
                      </div>
                    )}

                    {/* Visual Aspect Ratio Selector */}
                    {showAspectRatioSelector && previewImageUrl && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-lg font-semibold">Choose Aspect Ratio</Label>
                            <p className="text-sm text-gray-500 mt-1">Select the perfect aspect ratio for your gallery image</p>
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setShowAspectRatioSelector(false);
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

                        {/* Large Live Preview */}
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-center">
                            <div 
                              className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden shadow-sm max-w-md"
                              style={{ 
                                aspectRatio: aspectRatios.find(ar => ar.name === selectedAspectRatio)?.ratio || 16/9,
                                width: selectedAspectRatio === "9:16" || selectedAspectRatio === "4:5" || selectedAspectRatio === "2:3" ? "200px" : "300px"
                              }}
                            >
                              <img
                                src={previewImageUrl}
                                alt="Live Preview"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                          <div className="text-center mt-3">
                            <p className="text-lg font-semibold text-gray-800">{selectedAspectRatio}</p>
                            <p className="text-sm text-gray-500">
                              {aspectRatios.find(ar => ar.name === selectedAspectRatio)?.label} - {aspectRatios.find(ar => ar.name === selectedAspectRatio)?.description}
                            </p>
                          </div>
                        </div>
                        
                        {/* Aspect Ratio Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {aspectRatios.map((aspectRatio) => {
                            const Icon = aspectRatio.icon;
                            return (
                              <div 
                                key={aspectRatio.name}
                                className={`border-2 rounded-lg p-2 cursor-pointer transition-all duration-200 hover:scale-105 ${
                                  selectedAspectRatio === aspectRatio.name
                                    ? "border-blue-500 bg-blue-50 shadow-lg scale-105" 
                                    : "border-gray-200 hover:border-blue-300"
                                }`}
                                onClick={() => setSelectedAspectRatio(aspectRatio.name)}
                              >
                                <div 
                                  className="bg-gray-100 rounded-md overflow-hidden mb-2 mx-auto"
                                  style={{ 
                                    aspectRatio: aspectRatio.ratio,
                                    width: aspectRatio.name === "9:16" || aspectRatio.name === "4:5" || aspectRatio.name === "2:3" ? "30px" : "45px"
                                  }}
                                >
                                  <img
                                    src={previewImageUrl}
                                    alt={aspectRatio.label}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="text-center">
                                  <div className="flex items-center justify-center gap-1 mb-1">
                                    <Icon className="h-3 w-3" />
                                    <span className="text-xs font-semibold">{aspectRatio.name}</span>
                                  </div>
                                  <p className="text-xs text-gray-600">{aspectRatio.label}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <Button
                          type="button"
                          className="w-full"
                          onClick={handleApplyAspectRatio}
                          disabled={uploadMutation.isPending}
                        >
                          {uploadMutation.isPending ? "Uploading..." : `Apply ${selectedAspectRatio} Format`}
                        </Button>
                      </div>
                    )}

                    {/* Final Preview */}
                    {formData.imageUrl && !showAspectRatioSelector && (
                      <div className="space-y-2">
                        <div className="w-full h-32 border border-gray-200 rounded-lg overflow-hidden">
                          <img
                            src={formData.imageUrl}
                            alt="Selected"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setFormData(prev => ({ ...prev, imageUrl: "" }));
                            setSelectedFile(null);
                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                        >
                          Change Image
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Title */}
                <div className="grid gap-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter gallery item title"
                    required
                  />
                </div>

                {/* Description */}
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description || ""}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter gallery item description"
                    rows={3}
                  />
                </div>

                {/* Category */}
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsCreateDialogOpen(false);
                      resetForm();
                    }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={createMutation.isPending || !formData.title || !formData.category || !formData.imageUrl}
                    className="flex-1"
                  >
                    {createMutation.isPending ? "Creating..." : "Create Item"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Gallery Item</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete "{selectedItem?.title}"? 
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => selectedItem && deleteMutation.mutate(selectedItem.id)}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
}