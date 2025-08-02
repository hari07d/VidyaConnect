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
import { motion, AnimatePresence } from 'framer-motion';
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
  Maximize,
  Play,
  Clock,
  ExternalLink,
  Link as LinkIcon,
  FileVideo,
  CheckSquare,
  Square as SquareIcon,
  X
} from "lucide-react";
import type { GalleryItem, InsertGalleryItem, VideoItem, InsertVideoItem } from "@shared/schema";
import { LotusSpinner } from "@/components/ui/spiritual-spinner";
import VideoUploadWizard from "@/components/admin/VideoUploadWizard";

export default function GalleryManager() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // State management
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | VideoItem | null>(null);
  const [selectedVideoItem, setSelectedVideoItem] = useState<VideoItem | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  
  // Multi-select state
  const [isMultiSelectMode, setIsMultiSelectMode] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [isBulkDeleteDialogOpen, setIsBulkDeleteDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewImageUrl, setPreviewImageUrl] = useState<string>("");
  const [showAspectRatioSelector, setShowAspectRatioSelector] = useState(false);
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<string>("16:9");
  
  // Video upload state
  const [videoUploadMode, setVideoUploadMode] = useState<'file' | 'url'>('url');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isVideoWizardOpen, setIsVideoWizardOpen] = useState(false);

  // Animation variants
  const galleryContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const galleryItemVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: -20,
      transition: {
        duration: 0.3
      }
    }
  };

  const viewModeTransition = {
    type: "spring",
    stiffness: 200,
    damping: 20,
    duration: 0.4
  };

  const dialogVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 50
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.2
      }
    }
  };

  // Form data
  const [formData, setFormData] = useState<InsertGalleryItem>({
    title: "",
    description: "",
    imageUrl: "",
    category: ""
  });

  const [videoFormData, setVideoFormData] = useState<InsertVideoItem>({
    title: "",
    description: "",
    videoUrl: "",
    category: "",
    thumbnailUrl: "",
    duration: ""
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

  // Fetch video items
  const { data: videoItems = [], isLoading: isLoadingVideos } = useQuery({
    queryKey: ['/api/videos'],
    queryFn: () => fetch('/api/videos').then(res => res.json()) as Promise<VideoItem[]>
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
    mutationFn: async (values: InsertGalleryItem) => {
      const response = await apiRequest("POST", "/api/admin/gallery", values);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create gallery item");
      }
      return response.json();
    },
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
    mutationFn: async (id: number) => {
      const response = await apiRequest("DELETE", `/api/admin/gallery/${id}`);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete gallery item");
      }
      return response.json();
    },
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

  // Delete video item mutation
  const deleteVideoMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("DELETE", `/api/admin/videos/${id}`);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete video item");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/videos'] });
      setIsDeleteDialogOpen(false);
      setSelectedItem(null);
      toast({
        title: "Success",
        description: "Video deleted successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete video",
        variant: "destructive",
      });
    },
  });

  // Create video item mutation
  const createVideoMutation = useMutation({
    mutationFn: async (values: InsertVideoItem) => {
      const response = await apiRequest("POST", "/api/admin/videos", values);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create video item");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/videos'] });
      setIsCreateDialogOpen(false);
      resetVideoForm();
      toast({
        title: "Success",
        description: "Video item created successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create video item",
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

  // Reset video form
  const resetVideoForm = () => {
    setVideoFormData({
      title: "",
      description: "",
      videoUrl: "",
      category: "",
      thumbnailUrl: "",
      duration: ""
    });
    setVideoFile(null);
    setVideoUploadMode('url');
  };

  // Video file handling
  const handleVideoFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 100 * 1024 * 1024) { // 100MB limit for videos
        toast({
          title: "Video file too large",
          description: "Please select a video smaller than 100MB",
          variant: "destructive",
        });
        return;
      }

      if (!file.type.startsWith('video/')) {
        toast({
          title: "Invalid file type",
          description: "Please select a video file",
          variant: "destructive",
        });
        return;
      }

      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoFormData(prev => ({ ...prev, videoUrl: url }));
    }
  };

  // Handle video form submission
  const handleVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (videoUploadMode === 'file' && !videoFile) {
      toast({
        title: "Missing Video File",
        description: "Please upload a video file",
        variant: "destructive",
      });
      return;
    }

    if (videoUploadMode === 'url' && !videoFormData.videoUrl) {
      toast({
        title: "Missing Video URL",
        description: "Please provide a video URL",
        variant: "destructive",
      });
      return;
    }

    // If uploading a file, upload it first
    if (videoUploadMode === 'file' && videoFile) {
      try {
        const uploadResult = await uploadMutation.mutateAsync(videoFile);
        const videoData = {
          ...videoFormData,
          videoUrl: uploadResult.url
        };
        createVideoMutation.mutate(videoData);
      } catch (error) {
        toast({
          title: "Upload Failed",
          description: "Failed to upload video file",
          variant: "destructive",
        });
      }
    } else {
      // Direct URL submission
      createVideoMutation.mutate(videoFormData);
    }
  };

  // Handle wizard video submission
  const handleWizardVideoSubmit = (videoData: any) => {
    createVideoMutation.mutate(videoData);
  };

  // Bulk delete mutation for videos
  const bulkDeleteVideoMutation = useMutation({
    mutationFn: async (ids: number[]) => {
      const deletePromises = ids.map(id => 
        apiRequest("DELETE", `/api/admin/videos/${id}`)
      );
      const responses = await Promise.all(deletePromises);
      
      // Check if all deletions were successful
      const failedDeletions = responses.filter(response => !response.ok);
      if (failedDeletions.length > 0) {
        throw new Error(`Failed to delete ${failedDeletions.length} video(s)`);
      }
      
      return { deletedCount: ids.length };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/videos'] });
      setIsBulkDeleteDialogOpen(false);
      setSelectedItems(new Set());
      setIsMultiSelectMode(false);
      toast({
        title: "Success",
        description: `${data.deletedCount} video(s) deleted successfully`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete videos",
        variant: "destructive",
      });
    },
  });

  // Multi-select helper functions
  const toggleItemSelection = (id: number) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedItems(newSelected);
  };

  const selectAllVisibleItems = () => {
    const visibleIds = new Set(filteredVideoItems.map(item => item.id));
    setSelectedItems(visibleIds);
  };

  const clearSelection = () => {
    setSelectedItems(new Set());
    setIsMultiSelectMode(false);
  };

  // Filter gallery items
  const filteredItems = galleryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Filter video items
  const filteredVideoItems = videoItems.filter(item => {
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
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold">Media Management</h1>
            <p className="text-gray-500 mt-1">Manage temple photos and videos with categories and visual organization</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center gap-3"
          >
            {activeTab === 'videos' && (
              <>
                {isMultiSelectMode ? (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearSelection}
                      className="flex items-center gap-2"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </Button>
                    {selectedItems.size > 0 && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={selectAllVisibleItems}
                          className="flex items-center gap-2"
                        >
                          <CheckSquare className="h-4 w-4" />
                          Select All ({filteredVideoItems.length})
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setIsBulkDeleteDialogOpen(true)}
                          className="flex items-center gap-2"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete Selected ({selectedItems.size})
                        </Button>
                      </>
                    )}
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsMultiSelectMode(true)}
                    className="flex items-center gap-2"
                  >
                    <CheckSquare className="h-4 w-4" />
                    Multi-Select
                  </Button>
                )}
              </>
            )}
            <Button
              onClick={() => {
                if (activeTab === 'photos') {
                  setIsCreateDialogOpen(true);
                } else {
                  setIsVideoWizardOpen(true);
                }
              }}
              className="flex items-center gap-2"
            >
              <PlusCircle className="h-4 w-4" />
              {activeTab === 'photos' ? 'Add Photo' : 'Add Video'}
            </Button>
          </motion.div>
        </motion.div>

        {/* Tabs for Photos and Videos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'photos' | 'videos')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="photos" className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Photos ({filteredItems.length})
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center gap-2">
                <Monitor className="h-4 w-4" />
                Videos ({filteredVideoItems.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="photos" className="space-y-6">
              {/* Photo Filters and Search */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          placeholder="Search photos..."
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

              {/* Photo Gallery */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="h-5 w-5" />
                    Photos ({filteredItems.length} items)
                  </CardTitle>
                  <CardDescription>
                    Visual organization of temple gallery images by categories
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AnimatePresence mode="wait">
                    {isLoading ? (
                      <motion.div 
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-center py-12"
                      >
                        <LotusSpinner size="lg" />
                      </motion.div>
                    ) : filteredItems.length === 0 ? (
                      <motion.div 
                        key="empty"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="text-center py-12"
                      >
                        <motion.div
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        >
                          <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                        </motion.div>
                        <motion.p 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="text-lg font-medium text-gray-900 mb-2"
                        >
                          No photos found
                        </motion.p>
                        <motion.p 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-gray-500"
                        >
                          {searchTerm || categoryFilter !== "all" 
                            ? "Try adjusting your search or filter criteria" 
                            : "Add your first photo to get started"}
                        </motion.p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`${viewMode}-${categoryFilter}-${searchTerm}`}
                        layout
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={galleryContainerVariants}
                        className={viewMode === 'grid' 
                          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                          : "space-y-4"
                        }
                      >
                        {/* Photo grid items will be here */}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="videos" className="space-y-6">
              {/* Video Filters and Search */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          placeholder="Search videos..."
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

              {/* Video Gallery */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="h-5 w-5" />
                    Videos ({filteredVideoItems.length} items)
                  </CardTitle>
                  <CardDescription>
                    Temple video content organized by categories
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AnimatePresence mode="wait">
                    {isLoadingVideos ? (
                      <motion.div 
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-center py-12"
                      >
                        <LotusSpinner size="lg" />
                      </motion.div>
                    ) : filteredVideoItems.length === 0 ? (
                      <motion.div 
                        key="empty"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="text-center py-12"
                      >
                        <motion.div
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        >
                          <Monitor className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                        </motion.div>
                        <motion.p 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="text-lg font-medium text-gray-900 mb-2"
                        >
                          No videos found
                        </motion.p>
                        <motion.p 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-gray-500"
                        >
                          {searchTerm || categoryFilter !== "all" 
                            ? "Try adjusting your search or filter criteria" 
                            : "Add your first video to get started"}
                        </motion.p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`videos-${viewMode}-${categoryFilter}-${searchTerm}`}
                        layout
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={galleryContainerVariants}
                        className={viewMode === 'grid' 
                          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                          : "space-y-4"
                        }
                      >
                        <AnimatePresence mode="popLayout">
                          {filteredVideoItems.map((video, index) => {
                            const categoryInfo = getCategoryInfo(video.category);

                            return viewMode === 'grid' ? (
                              <motion.div
                                key={video.id}
                                layout
                                variants={galleryItemVariants}
                                initial="hidden"
                                animate="visible"
                                exit="hidden"
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ 
                                  y: -8,
                                  transition: { type: "spring", stiffness: 300, damping: 20 }
                                }}
                                className={`group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border ${
                                  selectedItems.has(video.id) ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-100'
                                }`}
                              >
                                {/* Multi-select checkbox */}
                                {isMultiSelectMode && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="absolute top-3 left-3 z-20"
                                  >
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleItemSelection(video.id);
                                      }}
                                      className="w-6 h-6 rounded bg-white/90 border-2 border-gray-300 flex items-center justify-center hover:bg-white transition-colors"
                                    >
                                      {selectedItems.has(video.id) ? (
                                        <CheckSquare className="w-4 h-4 text-blue-600" />
                                      ) : (
                                        <SquareIcon className="w-4 h-4 text-gray-400" />
                                      )}
                                    </button>
                                  </motion.div>
                                )}
                                <div className="aspect-video bg-gray-100 relative overflow-hidden">
                                  {video.videoUrl ? (
                                    <video
                                      src={video.videoUrl}
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                      poster={video.thumbnailUrl || undefined}
                                      muted
                                      onMouseEnter={(e) => {
                                        const videoEl = e.target as HTMLVideoElement;
                                        videoEl.currentTime = 2;
                                      }}
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                      <Monitor className="w-12 h-12 text-gray-400" />
                                    </div>
                                  )}
                                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                                    <motion.div
                                      initial={{ scale: 0 }}
                                      whileHover={{ scale: 1 }}
                                      className="bg-white bg-opacity-90 rounded-full p-3 shadow-lg"
                                    >
                                      <Play className="w-6 h-6 text-gray-800" />
                                    </motion.div>
                                  </div>
                                  <div className="absolute top-3 right-3 flex gap-2">
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.9 }}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedItem(video);
                                        setIsEditDialogOpen(true);
                                      }}
                                      className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-sm transition-all duration-200"
                                    >
                                      <Edit2 className="w-4 h-4 text-gray-600" />
                                    </motion.button>
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.9 }}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedItem(video);
                                        setIsDeleteDialogOpen(true);
                                      }}
                                      className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-sm transition-all duration-200"
                                    >
                                      <Trash2 className="w-4 h-4 text-red-500" />
                                    </motion.button>
                                  </div>
                                  <div className="absolute bottom-3 left-3">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryInfo.color}`}>
                                      {categoryInfo.label}
                                    </span>
                                  </div>
                                </div>
                                <div className="p-4">
                                  <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors duration-200 line-clamp-2 mb-2">
                                    {video.title}
                                  </h3>
                                  {video.description && (
                                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                                      {video.description}
                                    </p>
                                  )}
                                  <div className="flex items-center justify-between text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                      <Calendar className="w-3 h-3" />
                                      {video.createdAt ? new Date(video.createdAt).toLocaleDateString() : 'No date'}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Monitor className="w-3 h-3" />
                                      Video
                                    </span>
                                  </div>
                                </div>
                              </motion.div>
                            ) : (
                              // List view for videos
                              <motion.div
                                key={video.id}
                                layout
                                variants={galleryItemVariants}
                                initial="hidden"
                                animate="visible"
                                exit="hidden"
                                transition={{ delay: index * 0.03 }}
                                className={`group bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border ${
                                  selectedItems.has(video.id) ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-100'
                                }`}
                              >
                                <div className="p-4 flex items-center gap-4">
                                  {/* Multi-select checkbox for list view */}
                                  {isMultiSelectMode && (
                                    <motion.div
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                    >
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          toggleItemSelection(video.id);
                                        }}
                                        className="w-6 h-6 rounded border-2 border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                      >
                                        {selectedItems.has(video.id) ? (
                                          <CheckSquare className="w-4 h-4 text-blue-600" />
                                        ) : (
                                          <SquareIcon className="w-4 h-4 text-gray-400" />
                                        )}
                                      </button>
                                    </motion.div>
                                  )}
                                  <div className="w-24 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                    {video.videoUrl ? (
                                      <video
                                        src={video.videoUrl}
                                        className="w-full h-full object-cover"
                                        poster={video.thumbnailUrl || undefined}
                                        muted
                                      />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                        <Monitor className="w-6 h-6 text-gray-400" />
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between">
                                      <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors duration-200 truncate">
                                          {video.title}
                                        </h3>
                                        {video.description && (
                                          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                                            {video.description}
                                          </p>
                                        )}
                                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                          <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {video.createdAt ? new Date(video.createdAt).toLocaleDateString() : 'No date'}
                                          </span>
                                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${categoryInfo.color}`}>
                                            {categoryInfo.label}
                                          </span>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-2 ml-4">
                                        <motion.button
                                          whileHover={{ scale: 1.05 }}
                                          whileTap={{ scale: 0.95 }}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedItem(video);
                                            setIsEditDialogOpen(true);
                                          }}
                                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
                                        >
                                          <Edit2 className="w-4 h-4" />
                                        </motion.button>
                                        <motion.button
                                          whileHover={{ scale: 1.05 }}
                                          whileTap={{ scale: 0.95 }}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedItem(video);
                                            setIsDeleteDialogOpen(true);
                                          }}
                                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </motion.button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Legacy filters for old layout - will be removed */}
        <Card style={{ display: 'none' }}>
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
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center py-12"
                >
                  <LotusSpinner size="lg" />
                </motion.div>
              ) : filteredItems.length === 0 ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  </motion.div>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg font-medium text-gray-900 mb-2"
                  >
                    No gallery items found
                  </motion.p>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-500"
                  >
                    {searchTerm || categoryFilter !== "all" 
                      ? "Try adjusting your search or filter criteria" 
                      : "Add your first gallery item to get started"}
                  </motion.p>
                </motion.div>
              ) : (
                <motion.div
                  key={`${viewMode}-${categoryFilter}-${searchTerm}`}
                  layout
                  variants={galleryContainerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  transition={viewModeTransition}
                  className={
                    viewMode === 'grid' 
                      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                      : "space-y-4"
                  }
                >
                  <AnimatePresence mode="popLayout">
                    {filteredItems.map((item, index) => {
                      const categoryInfo = getCategoryInfo(item.category);

                      return viewMode === 'grid' ? (
                        <motion.div
                          key={item.id}
                          layout
                          variants={galleryItemVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          whileHover={{ 
                            y: -8,
                            scale: 1.02,
                            transition: { duration: 0.2 }
                          }}
                          whileTap={{ scale: 0.98 }}
                          className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                          <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                            <motion.img
                              src={item.imageUrl}
                              alt={item.title}
                              initial={{ scale: 1.1, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.6, delay: index * 0.1 }}
                              whileHover={{ scale: 1.05 }}
                              className="w-full h-full object-cover transition-transform duration-300"
                            />
                            <motion.div
                              initial={{ opacity: 0 }}
                              whileHover={{ opacity: 1 }}
                              className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center"
                            >
                              <motion.div
                                initial={{ scale: 0 }}
                                whileHover={{ scale: 1 }}
                                transition={{ delay: 0.1 }}
                                className="flex gap-2"
                              >
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  className="bg-white/90 hover:bg-white"
                                  onClick={() => {
                                    setSelectedItem(item);
                                    setIsEditDialogOpen(true);
                                  }}
                                >
                                  <Edit2 className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  className="bg-red-500/90 hover:bg-red-600"
                                  onClick={() => {
                                    setSelectedItem(item);
                                    setIsDeleteDialogOpen(true);
                                  }}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </motion.div>
                            </motion.div>
                          </div>
                          <motion.div 
                            className="p-4"
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 + 0.3 }}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-gray-900 truncate">{item.title}</h3>
                            </div>
                            {item.description && (
                              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                            )}
                            <div className="flex items-center justify-between">
                              <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <Badge className={categoryInfo.color}>
                                  {categoryInfo.label}
                                </Badge>
                              </motion.div>
                              <div className="flex items-center text-xs text-gray-500">
                                <Calendar className="h-3 w-3 mr-1" />
                                {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Unknown'}
                              </div>
                            </div>
                          </motion.div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={item.id}
                          layout
                          variants={galleryItemVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          whileHover={{ 
                            x: 4,
                            scale: 1.01,
                            transition: { duration: 0.2 }
                          }}
                          className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300"
                        >
                          <motion.div 
                            className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.2 }}
                          >
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </motion.div>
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
                          <motion.div 
                            className="flex gap-2"
                            initial={{ opacity: 0.7 }}
                            whileHover={{ opacity: 1 }}
                          >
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
                          </motion.div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Create Dialog */}
        <AnimatePresence>
          {isCreateDialogOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setIsCreateDialogOpen(false);
                  resetForm();
                }
              }}
            >
              <motion.div
                variants={dialogVariants}  
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <h2 className="text-xl font-semibold mb-4">
                  {activeTab === 'photos' ? 'Add New Photo' : 'Add New Video'}
                </h2>

              <form onSubmit={activeTab === 'photos' ? handleSubmit : handleVideoSubmit} className="space-y-4">
                {activeTab === 'photos' ? (
                  /* Photo Upload Section */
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
                  
                  {/* Title */}
                  <div className="grid gap-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter photo title"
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
                      placeholder="Enter photo description"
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
                </div>
                ) : (
                  /* Video Form Section */
                  <div className="space-y-4">
                    {/* Video Upload Options */}
                    <div className="grid gap-2">
                      <Label>Video Source</Label>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant={videoUploadMode === 'file' ? 'default' : 'outline'}
                          onClick={() => setVideoUploadMode('file')}
                          className="flex-1"
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Upload File
                        </Button>
                        <Button
                          type="button"
                          variant={videoUploadMode === 'url' ? 'default' : 'outline'}
                          onClick={() => setVideoUploadMode('url')}
                          className="flex-1"
                        >
                          <LinkIcon className="h-4 w-4 mr-2" />
                          Video URL
                        </Button>
                      </div>
                    </div>

                    {/* Video Upload/URL Input */}
                    {videoUploadMode === 'file' ? (
                      <div className="grid gap-2">
                        <Label htmlFor="videoFile">Upload Video File</Label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <input
                            type="file"
                            id="videoFile"
                            accept="video/*"
                            onChange={handleVideoFileChange}
                            className="hidden"
                          />
                          <label htmlFor="videoFile" className="cursor-pointer">
                            {videoFile ? (
                              <div className="space-y-2">
                                <FileVideo className="mx-auto h-8 w-8 text-blue-500" />
                                <p className="text-sm font-medium">{videoFile.name}</p>
                                <p className="text-xs text-gray-500">
                                  {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                                </p>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setVideoFile(null);
                                    setVideoFormData(prev => ({ ...prev, videoUrl: '' }));
                                  }}
                                >
                                  Remove File
                                </Button>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <FileVideo className="mx-auto h-8 w-8 text-gray-400" />
                                <p className="text-sm font-medium">Click to upload video</p>
                                <p className="text-xs text-gray-500">
                                  MP4, WebM, MOV up to 100MB
                                </p>
                              </div>
                            )}
                          </label>
                        </div>
                      </div>
                    ) : (
                      <div className="grid gap-2">
                        <Label htmlFor="videoUrl">Video URL</Label>
                        <Input
                          id="videoUrl"
                          value={videoFormData.videoUrl}
                          onChange={(e) => setVideoFormData(prev => ({ ...prev, videoUrl: e.target.value }))}
                          placeholder="Enter video URL (YouTube, Vimeo, etc.)"
                          required
                        />
                      </div>
                    )}

                    {/* Title */}
                    <div className="grid gap-2">
                      <Label htmlFor="videoTitle">Title</Label>
                      <Input
                        id="videoTitle"
                        value={videoFormData.title}
                        onChange={(e) => setVideoFormData(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter video title"
                        required
                      />
                    </div>

                    {/* Description */}
                    <div className="grid gap-2">
                      <Label htmlFor="videoDescription">Description</Label>
                      <Textarea
                        id="videoDescription"
                        value={videoFormData.description || ""}
                        onChange={(e) => setVideoFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Enter video description"
                        rows={3}
                      />
                    </div>

                    {/* Thumbnail URL */}
                    <div className="grid gap-2">
                      <Label htmlFor="thumbnailUrl">Thumbnail URL (Optional)</Label>
                      <Input
                        id="thumbnailUrl"
                        value={videoFormData.thumbnailUrl || ""}
                        onChange={(e) => setVideoFormData(prev => ({ ...prev, thumbnailUrl: e.target.value }))}
                        placeholder="Enter thumbnail image URL"
                      />
                    </div>

                    {/* Duration */}
                    <div className="grid gap-2">
                      <Label htmlFor="duration">Duration (Optional)</Label>
                      <Input
                        id="duration"
                        value={videoFormData.duration || ""}
                        onChange={(e) => setVideoFormData(prev => ({ ...prev, duration: e.target.value }))}
                        placeholder="e.g., 5:30, 1h 20m"
                      />
                    </div>

                    {/* Category */}
                    <div className="grid gap-2">
                      <Label htmlFor="videoCategory">Category</Label>
                      <Select
                        value={videoFormData.category}
                        onValueChange={(value) => setVideoFormData(prev => ({ ...prev, category: value }))}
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
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsCreateDialogOpen(false);
                      if (activeTab === 'photos') {
                        resetForm();
                      } else {
                        resetVideoForm();
                      }
                    }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={
                      activeTab === 'photos' 
                        ? (createMutation.isPending || !formData.title || !formData.category || !formData.imageUrl)
                        : (createVideoMutation.isPending || !videoFormData.title || !videoFormData.category || !videoFormData.videoUrl)
                    }
                    className="flex-1"
                  >
                    {activeTab === 'photos' 
                      ? (createMutation.isPending ? "Creating..." : "Create Photo")
                      : (createVideoMutation.isPending ? "Creating..." : "Create Video")
                    }
                  </Button>
                </div>
              </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Dialog */}
        <AnimatePresence>
          {isDeleteDialogOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setIsDeleteDialogOpen(false);
                }
              }}
            >
              <motion.div
                variants={dialogVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white rounded-lg p-6 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <Trash2 className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Delete {activeTab === 'photos' ? 'Photo' : 'Video'}</h3>
                    <p className="text-sm text-gray-500">This action cannot be undone</p>
                  </div>
                </div>
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-gray-600 mb-6"
                >
                  Are you sure you want to delete "<strong>{selectedItem?.title}</strong>"?
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-3 justify-end"
                >
                  <Button
                    variant="outline"
                    onClick={() => setIsDeleteDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      if (selectedItem) {
                        if (activeTab === 'photos') {
                          deleteMutation.mutate(selectedItem.id);
                        } else {
                          deleteVideoMutation.mutate(selectedItem.id);
                        }
                      }
                    }}
                    disabled={activeTab === 'photos' ? deleteMutation.isPending : deleteVideoMutation.isPending}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    {(activeTab === 'photos' ? deleteMutation.isPending : deleteVideoMutation.isPending) ? "Deleting..." : "Delete"}
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bulk Delete Confirmation Dialog */}
        <AnimatePresence>
          {isBulkDeleteDialogOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setIsBulkDeleteDialogOpen(false);
                }
              }}
            >
              <motion.div
                variants={dialogVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white rounded-lg p-6 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <Trash2 className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Delete Multiple Videos</h3>
                    <p className="text-sm text-gray-500">This action cannot be undone</p>
                  </div>
                </div>
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-gray-600 mb-6"
                >
                  Are you sure you want to delete <strong>{selectedItems.size} video(s)</strong>?
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-3 justify-end"
                >
                  <Button
                    variant="outline"
                    onClick={() => setIsBulkDeleteDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => bulkDeleteVideoMutation.mutate(Array.from(selectedItems))}
                    disabled={bulkDeleteVideoMutation.isPending}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    {bulkDeleteVideoMutation.isPending ? "Deleting..." : `Delete ${selectedItems.size} Videos`}
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video Upload Wizard */}
        <VideoUploadWizard
          isOpen={isVideoWizardOpen}
          onClose={() => setIsVideoWizardOpen(false)}
          onSubmit={handleWizardVideoSubmit}
          isSubmitting={createVideoMutation.isPending}
          categories={categories}
          uploadMutation={uploadMutation}
        />
      </div>
    </AdminLayout>
  );
}