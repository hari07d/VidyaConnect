import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Image as ImageIcon, Video, Search, Calendar, Filter, Grid, List, Download, Share2, Heart, Eye, ZoomIn, Play, Pause, Volume2, VolumeX, Maximize, ChevronLeft, ChevronRight, RotateCw, Star, SlidersHorizontal } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";
import HeroSection from "@/components/HeroSection";
import { motion, AnimatePresence } from "framer-motion";
import { formatDistanceToNow } from "date-fns";

interface GalleryItem {
  id: number;
  title: string;
  description?: string;
  imageUrl: string;
  altText?: string;
  category: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

interface HeroImage {
  id: number;
  title: string;
  description?: string | null;
  imageUrl: string;
  altText?: string | null;
  page: string;
  position: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface VideoItem {
  id: number;
  title: string;
  description?: string | null;
  videoUrl: string;
  thumbnailUrl?: string | null;
  duration?: string | null;
  category: string;
  videoType: string;
  createdAt: string;
  createdBy: number;
}

export default function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "title" | "popular">("newest");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [isSlideshow, setIsSlideshow] = useState(false);
  const [slideshowInterval, setSlideshowInterval] = useState<NodeJS.Timeout | null>(null);

  // Fetch gallery items
  const { data: galleryItems = [], isLoading: isLoadingGallery } = useQuery<GalleryItem[]>({
    queryKey: ["/api/gallery"],
    select: (data) => data || []
  });

  // Fetch hero images for gallery page
  const { data: heroImages = [], isLoading: isLoadingHeroImages } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images"],
    select: (data) => data?.filter(item => item.page === "gallery") || []
  });

  // Fetch videos from the API
  const { data: videoItems = [], isLoading: isLoadingVideos } = useQuery<VideoItem[]>({
    queryKey: ["/api/videos"],
    select: (data) => {
      console.log("Raw video data from API:", data);
      return data || [];
    }
  });

  // Advanced filtering and sorting function
  const sortItems = (items: any[]) => {
    switch (sortBy) {
      case "newest":
        return [...items].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case "oldest":
        return [...items].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      case "title":
        return [...items].sort((a, b) => a.title.localeCompare(b.title));
      case "popular":
        return [...items].sort((a, b) => (b.views || 0) - (a.views || 0));
      default:
        return items;
    }
  };

  // Filter functions
  const filteredGalleryItems = sortItems(galleryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }));

  const filteredVideoItems = sortItems(videoItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }));

  // Get unique categories
  const photoCategories = Array.from(new Set(galleryItems.map(item => item.category)));
  const videoCategories = Array.from(new Set(videoItems.map(item => item.category)));
  const allCategories = Array.from(new Set([...photoCategories, ...videoCategories]));

  // Handle favorites
  const toggleFavorite = (id: number) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
    localStorage.setItem('gallery-favorites', JSON.stringify(Array.from(newFavorites)));
  };

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('gallery-favorites');
    if (saved) {
      setFavorites(new Set(JSON.parse(saved)));
    }
  }, []);

  // Slideshow functionality
  const startSlideshow = (items: any[]) => {
    setIsSlideshow(true);
    setIsLightboxOpen(true);
    setSelectedItem(items[0]);
    setLightboxIndex(0);
    
    const interval = setInterval(() => {
      setLightboxIndex(prev => {
        const next = (prev + 1) % items.length;
        setSelectedItem(items[next]);
        return next;
      });
    }, 3000);
    setSlideshowInterval(interval);
  };

  const stopSlideshow = () => {
    setIsSlideshow(false);
    if (slideshowInterval) {
      clearInterval(slideshowInterval);
      setSlideshowInterval(null);
    }
  };

  // Navigation functions
  const navigateItem = (direction: 'prev' | 'next', items: any[]) => {
    const currentIndex = lightboxIndex;
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % items.length 
      : (currentIndex - 1 + items.length) % items.length;
    
    setLightboxIndex(newIndex);
    setSelectedItem(items[newIndex]);
  };

  // Download function
  const downloadItem = async (item: any) => {
    try {
      const response = await fetch(item.imageUrl || item.thumbnailUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${item.title.replace(/[^a-zA-Z0-9]/g, '_')}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  // Share function
  const shareItem = async (item: any) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: item.description,
          url: window.location.href
        });
      } catch (error) {
        console.error('Share failed:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${item.title} - ${window.location.href}`);
    }
  };

  // Lightbox modal component
  const LightboxModal = ({ item, items, type }: { item: any, items: any[], type: "photos" | "videos" }) => (
    <Dialog open={isLightboxOpen} onOpenChange={(open) => {
      setIsLightboxOpen(open);
      if (!open) stopSlideshow();
    }}>
      <DialogContent className="max-w-6xl w-full h-[90vh] p-0 bg-black/95">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Navigation buttons */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white hover:bg-black/70"
            onClick={() => navigateItem('prev', items)}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white hover:bg-black/70"
            onClick={() => navigateItem('next', items)}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Content */}
          <div className="w-full h-full flex items-center justify-center p-8">
            {type === "videos" ? (
              <div className="relative w-full max-w-4xl aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${item.videoUrl?.split('v=')[1]?.split('&')[0]}?autoplay=1`}
                  className="w-full h-full rounded-lg"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>
            ) : (
              <img
                src={item.imageUrl}
                alt={item.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            )}
          </div>

          {/* Controls */}
          <div className="absolute top-4 right-4 flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="bg-black/50 text-white hover:bg-black/70"
              onClick={() => toggleFavorite(item.id)}
            >
              <Heart className={`h-5 w-5 ${favorites.has(item.id) ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="bg-black/50 text-white hover:bg-black/70"
              onClick={() => downloadItem(item)}
            >
              <Download className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="bg-black/50 text-white hover:bg-black/70"
              onClick={() => shareItem(item)}
            >
              <Share2 className="h-5 w-5" />
            </Button>
            {!isSlideshow ? (
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/50 text-white hover:bg-black/70"
                onClick={() => startSlideshow(items)}
              >
                <Play className="h-5 w-5" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="bg-black/50 text-white hover:bg-black/70"
                onClick={stopSlideshow}
              >
                <Pause className="h-5 w-5" />
              </Button>
            )}
          </div>

          {/* Info overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            {item.description && (
              <p className="text-sm opacity-90 mb-2">{item.description}</p>
            )}
            <div className="flex items-center gap-4 text-xs">
              <Badge variant="outline" className="border-white/30 text-white">
                {item.category}
              </Badge>
              <span>{formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</span>
              {type === "videos" && item.duration && (
                <span>Duration: {item.duration}</span>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const GalleryGrid = ({ items, type }: { items: any[], type: "photos" | "videos" }) => {
    console.log(`GalleryGrid - type: ${type}, items count: ${items.length}`, items);
    return (
      <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}>
      <AnimatePresence>
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card 
              className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-orange-200 cursor-pointer relative"
              onClick={() => {
                setSelectedItem(item);
                setLightboxIndex(index);
                setIsLightboxOpen(true);
              }}
            >
              <CardContent className="p-0 relative">
                {type === "photos" ? (
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.altText || item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Quick action buttons */}
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 bg-black/50 text-white hover:bg-black/70"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(item.id);
                        }}
                      >
                        <Heart className={`h-4 w-4 ${favorites.has(item.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 bg-black/50 text-white hover:bg-black/70"
                        onClick={(e) => {
                          e.stopPropagation();
                          shareItem(item);
                        }}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                        {item.description && (
                          <p className="text-sm opacity-90 line-clamp-2">{item.description}</p>
                        )}
                      </div>
                    </div>

                    {/* Zoom indicator */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-black/50 rounded-full p-2">
                        <ZoomIn className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-video relative overflow-hidden bg-gray-100">
                    {item.thumbnailUrl ? (
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-100 to-yellow-100">
                        <Video className="h-16 w-16 text-orange-500" />
                      </div>
                    )}

                    {/* Quick action buttons for videos */}
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 bg-black/50 text-white hover:bg-black/70"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(item.id);
                        }}
                      >
                        <Heart className={`h-4 w-4 ${favorites.has(item.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 bg-black/50 text-white hover:bg-black/70"
                        onClick={(e) => {
                          e.stopPropagation();
                          shareItem(item);
                        }}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 rounded-full p-3">
                        <Play className="h-8 w-8 text-orange-600" />
                      </div>
                    </div>
                    
                    {item.duration && (
                      <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">
                        {item.duration}
                      </Badge>
                    )}

                    {/* Video type indicator */}
                    <Badge className="absolute top-2 left-2 bg-red-600 text-white">
                      <Video className="h-3 w-3 mr-1" />
                      {(item as VideoItem).videoType || 'VIDEO'}
                    </Badge>
                  </div>
                )}
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 text-orange-900">{item.title}</h3>
                  {item.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                  )}
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <Badge variant="outline" className="border-orange-200 text-orange-700">
                      {item.category}
                    </Badge>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  
                  {type === "photos" && item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {item.tags.slice(0, 3).map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {item.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{item.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}
                  {type === "videos" && (
                    <div className="mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {(item as VideoItem).videoType || 'video'}
                      </Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-yellow-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {isLoadingHeroImages ? (
          <div className="animate-pulse relative rounded-xl overflow-hidden shadow-lg bg-gray-300 h-[300px]"></div>
        ) : heroImages.length > 0 ? (
          <HeroSection
            title="Gallery"
            subtitle="Cherished moments and sacred memories"
            images={heroImages}
            height="sm"
            showButton={false}
          />
        ) : (
          <HeroSection
            title="Gallery"
            subtitle="Cherished moments and sacred memories"
            imageUrl="/attached_assets/SVT2__23.12.17.jpg"
            height="sm"
            showButton={false}
          />
        )}
      </section>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <h1 className="text-3xl font-bold text-orange-900">
              <TranslatedText textKey="gallery.title" defaultText="Gallery" />
            </h1>
            
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="bg-orange-600 hover:bg-orange-700"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="bg-orange-600 hover:bg-orange-700"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search photos and videos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-orange-200 focus:border-orange-500"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40 border-orange-200 focus:border-orange-500">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {allCategories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-gray-500" />
                <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                  <SelectTrigger className="w-32 border-orange-200 focus:border-orange-500">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                    <SelectItem value="title">Title</SelectItem>
                    <SelectItem value="popular">Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => startSlideshow(filteredGalleryItems.length > 0 ? filteredGalleryItems : filteredVideoItems)}
                className="border-orange-200 text-orange-700 hover:bg-orange-50"
              >
                <Play className="h-4 w-4 mr-2" />
                Slideshow
              </Button>
            </div>
          </div>
        </div>

        {/* Gallery Tabs */}
        <Tabs defaultValue="photos" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="photos" className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              <TranslatedText textKey="gallery.photos" defaultText="Photos" />
              <Badge variant="secondary" className="ml-1">
                {filteredGalleryItems.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              <TranslatedText textKey="gallery.videos" defaultText="Videos" />
              <Badge variant="secondary" className="ml-1">
                {filteredVideoItems.length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="photos" className="mt-0">
            {selectedItem && (
              <LightboxModal item={selectedItem} items={filteredGalleryItems} type="photos" />
            )}
            {isLoadingGallery ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-300 aspect-video rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </div>
                ))}
              </div>
            ) : filteredGalleryItems.length > 0 ? (
              <GalleryGrid items={filteredGalleryItems} type="photos" />
            ) : (
              <div className="text-center py-12">
                <ImageIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  <TranslatedText textKey="gallery.noPhotos" defaultText="No photos found" />
                </h3>
                <p className="text-gray-500">
                  <TranslatedText textKey="gallery.tryDifferentSearch" defaultText="Try adjusting your search or category filter" />
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="videos" className="mt-0">
            {selectedItem && (
              <LightboxModal item={selectedItem} items={filteredVideoItems} type="videos" />
            )}
            {isLoadingVideos ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-300 aspect-video rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </div>
                ))}
              </div>
            ) : filteredVideoItems.length > 0 ? (
              <GalleryGrid items={filteredVideoItems} type="videos" />
            ) : (
              <div className="text-center py-12">
                <Video className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  <TranslatedText textKey="gallery.noVideos" defaultText="No videos found" />
                </h3>
                <p className="text-gray-500">
                  <TranslatedText textKey="gallery.tryDifferentSearch" defaultText="Try adjusting your search or category filter" />
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}