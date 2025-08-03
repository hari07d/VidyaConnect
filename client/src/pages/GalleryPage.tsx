import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Image as ImageIcon, Video, Search, Calendar, Filter, Grid, List } from "lucide-react";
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

  // Filter functions
  const filteredGalleryItems = galleryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredVideoItems = videoItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });



  // Get unique categories
  const photoCategories = Array.from(new Set(galleryItems.map(item => item.category)));
  const videoCategories = Array.from(new Set(videoItems.map(item => item.category)));
  const allCategories = Array.from(new Set([...photoCategories, ...videoCategories]));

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
            <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-orange-200">
              <CardContent className="p-0">
                {type === "photos" ? (
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.altText || item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                        {item.description && (
                          <p className="text-sm opacity-90 line-clamp-2">{item.description}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-video relative overflow-hidden bg-gray-100">
                    {item.thumbnailUrl ? (
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-100 to-yellow-100">
                        <Video className="h-16 w-16 text-orange-500" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 rounded-full p-3">
                        <Video className="h-8 w-8 text-orange-600" />
                      </div>
                    </div>
                    {item.duration && (
                      <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">
                        {item.duration}
                      </Badge>
                    )}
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
            
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-orange-200 rounded-md px-3 py-2 bg-white focus:border-orange-500 focus:outline-none"
              >
                <option value="all">All Categories</option>
                {allCategories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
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