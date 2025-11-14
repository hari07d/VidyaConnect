import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { useState, useMemo, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Church, 
  Heart, 
  FileText, 
  CalendarDays, 
  Star, 
  Clock, 
  Building, 
  Gift,
  Users,
  LucideIcon,
  Flame,
  Sun,
  Crown,
  Sparkles,
  BookOpen,
  Wheat,
  Search,
  SlidersHorizontal,
  X,
  Calendar,
  IndianRupee,
  ArrowUpDown,
  Grid3x3,
  List,
  TrendingUp,
  Eye,
  Info,
  LayoutGrid,
  Share2,
  Copy,
  Check,
  Scale,
  BarChart3,
  MessageCircle,
  Percent
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import type { SevaItem, SevaType } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  isPremium?: boolean;
  isNew?: boolean;
}

function ServiceCard({ title, description, icon: Icon, href, isPremium, isNew }: ServiceCardProps) {
  return (
    <Card className="h-full hover:shadow-md transition-all duration-300 hover:border-orange-200 overflow-hidden group">
      <CardHeader className="p-4 pb-0">
        <div className="flex justify-between items-start mb-2">
          <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-700 group-hover:bg-orange-200 transition-all duration-300">
            <Icon className="h-5 w-5" />
          </div>
          <div className="space-x-2">
            {isNew && (
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">New</Badge>
            )}
            {isPremium && (
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Premium</Badge>
            )}
          </div>
        </div>
        <CardTitle className="text-lg font-medium text-orange-800 group-hover:text-orange-700">{title}</CardTitle>
        <CardDescription className="text-sm mt-1">{description}</CardDescription>
      </CardHeader>
      <CardFooter className="p-4 pt-0 mt-auto">
        <Link href={href}>
          <Button variant="outline" className="w-full mt-3 border-orange-200 text-orange-700 hover:bg-orange-50">
            Access Service
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

const categoryLabels: Record<string, string> = {
  daily_pooja: "Daily Pooja",
  vedic_chanting: "Vedic Chanting",
  annadana: "Annadana",
  special_occasion: "Special Occasion",
};

const categoryIcons: Record<string, LucideIcon> = {
  daily_pooja: Sun,
  vedic_chanting: BookOpen,
  annadana: Wheat,
  special_occasion: Crown,
};

const categoryDescriptions: Record<string, string> = {
  daily_pooja: "Traditional daily worship rituals performed at the temple",
  vedic_chanting: "Sacred Vedic recitations and parayana ceremonies",
  annadana: "Feed the devotees and support meal distribution",
  special_occasion: "Sevas for birthdays, anniversaries, and special events",
};

export default function OnlineServicesPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("name");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [quickViewSeva, setQuickViewSeva] = useState<SevaItem | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonSevas, setComparisonSevas] = useState<number[]>([]);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [shareSevaId, setShareSevaId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [showStats, setShowStats] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("seva-favorites");
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error("Failed to parse favorites from localStorage", e);
      }
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("seva-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (sevaId: number) => {
    setFavorites(prev => {
      const isFavorite = prev.includes(sevaId);
      if (isFavorite) {
        toast({
          title: "Removed from favorites",
          description: "Seva removed from your wishlist",
        });
        return prev.filter(id => id !== sevaId);
      } else {
        toast({
          title: "Added to favorites",
          description: "Seva saved to your wishlist",
        });
        return [...prev, sevaId];
      }
    });
  };

  const toggleComparison = (sevaId: number) => {
    setComparisonSevas(prev => {
      if (prev.includes(sevaId)) {
        return prev.filter(id => id !== sevaId);
      } else if (prev.length >= 3) {
        toast({
          title: "Maximum reached",
          description: "You can compare up to 3 sevas at a time",
          variant: "destructive",
        });
        return prev;
      } else {
        return [...prev, sevaId];
      }
    });
  };

  const shareSevaUrl = (sevaId: number) => {
    setShareSevaId(sevaId);
    setShowShareDialog(true);
  };

  const copyShareLink = () => {
    if (shareSevaId) {
      const url = `${window.location.origin}/seva-booking/${shareSevaId}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "Share this link with others",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareWhatsApp = () => {
    if (shareSevaId) {
      const seva = sevaItems.find(s => s.id === shareSevaId);
      if (seva) {
        const url = `${window.location.origin}/seva-booking/${shareSevaId}`;
        const text = `Check out this seva: ${seva.name} - ₹${seva.amount}\n${url}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
      }
    }
  };

  const { data: sevaGroups = [] } = useQuery<any[]>({
    queryKey: ["/api/seva-groups"],
  });

  const enabledSevaGroups = sevaGroups.filter(group => group.isEnabled);
  const enabledGroupIds = new Set(enabledSevaGroups.map(group => group.id));
  
  const { data: allSevaItems = [], isLoading } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });

  const { data: sevaTypes = [] } = useQuery<SevaType[]>({
    queryKey: ["/api/seva-types"],
  });

  const sevaTypeMap = useMemo(() => {
    const map = new Map<number, SevaType>();
    sevaTypes.forEach(type => map.set(type.id, type));
    return map;
  }, [sevaTypes]);
  
  const sevaItems = useMemo(() => {
    return allSevaItems.filter(item => {
      if (!enabledGroupIds.has(item.groupId)) return false;
      
      if (item.sevaTypeId) {
        const sevaType = sevaTypeMap.get(item.sevaTypeId);
        return sevaType !== undefined;
      }
      return false;
    });
  }, [allSevaItems, enabledGroupIds, sevaTypeMap]);

  const filteredAndSortedSevas = useMemo(() => {
    let filtered = [...sevaItems];

    if (selectedCategory !== "all") {
      filtered = filtered.filter(item => {
        if (item.sevaTypeId) {
          const sevaType = sevaTypeMap.get(item.sevaTypeId);
          return sevaType?.category === selectedCategory;
        }
        return false;
      });
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.sevaType?.toLowerCase().includes(query) ||
        item.instructions?.toLowerCase().includes(query)
      );
    }

    if (priceRange !== "all") {
      filtered = filtered.filter(item => {
        const price = parseFloat(item.amount);
        switch (priceRange) {
          case "0-500": return price <= 500;
          case "500-1000": return price > 500 && price <= 1000;
          case "1000-2000": return price > 1000 && price <= 2000;
          case "2000+": return price > 2000;
          default: return true;
        }
      });
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return parseFloat(a.amount) - parseFloat(b.amount);
        case "price-high":
          return parseFloat(b.amount) - parseFloat(a.amount);
        case "time":
          return (a.sevaTime || "").localeCompare(b.sevaTime || "");
        default:
          return 0;
      }
    });

    return filtered;
  }, [sevaItems, searchQuery, priceRange, sortBy, selectedCategory, sevaTypeMap]);

  const sevasByCategory = useMemo(() => {
    const grouped: Record<string, SevaItem[]> = {};
    
    filteredAndSortedSevas.forEach(item => {
      if (item.sevaTypeId) {
        const sevaType = sevaTypeMap.get(item.sevaTypeId);
        if (sevaType?.category) {
          if (!grouped[sevaType.category]) {
            grouped[sevaType.category] = [];
          }
          grouped[sevaType.category].push(item);
        }
      }
    });
    
    return grouped;
  }, [filteredAndSortedSevas, sevaTypeMap]);

  const featuredSevas = useMemo(() => {
    return sevaItems
      .sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount))
      .slice(0, 3);
  }, [sevaItems]);

  const categoryStats = useMemo(() => {
    const stats: Record<string, number> = {};
    sevaItems.forEach(item => {
      if (item.sevaTypeId) {
        const sevaType = sevaTypeMap.get(item.sevaTypeId);
        if (sevaType?.category) {
          stats[sevaType.category] = (stats[sevaType.category] || 0) + 1;
        }
      }
    });
    return stats;
  }, [sevaItems, sevaTypeMap]);

  const dailyPoojaGroups = useMemo(() => {
    const dailyPoojaItems = sevaItems.filter(item => {
      if (item.sevaTypeId) {
        const sevaType = sevaTypeMap.get(item.sevaTypeId);
        return sevaType?.category === "daily_pooja";
      }
      return false;
    });

    const groupIdsSet = new Set(dailyPoojaItems.map(item => item.groupId));
    
    return enabledSevaGroups.filter(group => groupIdsSet.has(group.id));
  }, [sevaItems, sevaTypeMap, enabledSevaGroups]);

  const statistics = useMemo(() => {
    const totalSevas = sevaItems.length;
    const avgPrice = sevaItems.reduce((sum, item) => sum + parseFloat(item.amount), 0) / totalSevas;
    const highestPrice = Math.max(...sevaItems.map(item => parseFloat(item.amount)));
    const lowestPrice = Math.min(...sevaItems.map(item => parseFloat(item.amount)));
    const popularSevas = sevaItems.filter(item => parseFloat(item.amount) > 2000).length;
    const affordableSevas = sevaItems.filter(item => parseFloat(item.amount) <= 500).length;
    
    return {
      total: totalSevas,
      avgPrice: avgPrice.toFixed(0),
      highest: highestPrice,
      lowest: lowestPrice,
      popular: popularSevas,
      affordable: affordableSevas,
      favorites: favorites.length,
    };
  }, [sevaItems, favorites.length]);

  const getRelatedSevas = (seva: SevaItem) => {
    const sevaType = seva.sevaTypeId ? sevaTypeMap.get(seva.sevaTypeId) : null;
    if (!sevaType?.category) return [];

    const price = parseFloat(seva.amount);
    const priceMin = price * 0.7;
    const priceMax = price * 1.3;

    return sevaItems
      .filter(item => {
        if (item.id === seva.id) return false;
        const itemType = item.sevaTypeId ? sevaTypeMap.get(item.sevaTypeId) : null;
        const itemPrice = parseFloat(item.amount);
        
        return (
          itemType?.category === sevaType.category ||
          (itemPrice >= priceMin && itemPrice <= priceMax)
        );
      })
      .sort((a, b) => {
        const aType = a.sevaTypeId ? sevaTypeMap.get(a.sevaTypeId) : null;
        const aPrice = parseFloat(a.amount);
        const aPriceDiff = Math.abs(aPrice - price);
        const aSameCategory = aType?.category === sevaType.category;
        
        const bType = b.sevaTypeId ? sevaTypeMap.get(b.sevaTypeId) : null;
        const bPrice = parseFloat(b.amount);
        const bPriceDiff = Math.abs(bPrice - price);
        const bSameCategory = bType?.category === sevaType.category;
        
        if (aSameCategory && !bSameCategory) return -1;
        if (!aSameCategory && bSameCategory) return 1;
        return aPriceDiff - bPriceDiff;
      })
      .slice(0, 3);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedDate("");
    setPriceRange("all");
    setSortBy("name");
    setSelectedCategory("all");
  };

  const hasActiveFilters = searchQuery || selectedDate || priceRange !== "all" || sortBy !== "name" || selectedCategory !== "all";

  const renderGroupCard = (group: any) => {
    const groupItems = sevaItems.filter(item => item.groupId === group.id);
    
    // Get image from seva_type through seva_items
    let imageUrl = null;
    if (groupItems.length > 0) {
      const firstItem = groupItems[0];
      if (firstItem.sevaTypeId) {
        const sevaType = sevaTypeMap.get(firstItem.sevaTypeId);
        imageUrl = sevaType?.imageUrl || null;
      }
    }
    
    // Fallback to group.images if available
    if (!imageUrl) {
      const images = Array.isArray(group.images) ? group.images : [];
      imageUrl = images.length > 0 ? images[0] : null;
    }
    
    return (
      <Card 
        key={group.id} 
        className="hover:shadow-xl transition-all duration-300 hover:border-orange-300 hover:scale-[1.02] bg-white flex flex-col overflow-hidden group"
        data-testid={`card-group-${group.id}`}
      >
        <div className="relative h-48 bg-gradient-to-br from-orange-100 via-amber-100 to-orange-200 flex items-center justify-center overflow-hidden">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={group.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <Sun className="h-20 w-20 text-orange-600 opacity-80 group-hover:scale-110 transition-transform duration-300" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          <div className="absolute bottom-3 left-3 right-3">
            <h4 className="text-white font-bold text-lg drop-shadow-lg">{group.name}</h4>
          </div>
        </div>
        
        <CardContent className="p-5 flex-1 flex flex-col">
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
            {group.description}
          </p>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{groupItems.length} seva{groupItems.length !== 1 ? 's' : ''}</span>
            </div>
          </div>

          <Link href={`/seva-group/${group.id}`} className="w-full">
            <Button 
              className="w-full bg-orange-600 hover:bg-orange-700 font-medium gap-2"
              data-testid={`button-view-group-${group.id}`}
            >
              <Eye className="h-4 w-4" />
              View Sevas
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  };

  const renderSevaCard = (item: SevaItem) => {
    const sevaType = item.sevaTypeId ? sevaTypeMap.get(item.sevaTypeId) : null;
    const ItemCategoryIcon = sevaType?.category ? categoryIcons[sevaType.category] || Sun : Sun;
    const price = parseFloat(item.amount);
    const isPopular = price > 2000;
    const isNew = item.id && item.id > 40;
    
    if (viewMode === "list") {
      return (
        <Card 
          key={item.id} 
          className="hover:shadow-lg transition-all duration-300 hover:border-orange-300 bg-white overflow-hidden group"
          data-testid={`card-seva-${item.id}`}
        >
          <div className="flex flex-col md:flex-row">
            <div className="p-6 flex-1">
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-orange-700 flex-shrink-0">
                  <ItemCategoryIcon className="h-8 w-8" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1">
                      <CardTitle className="text-xl font-semibold text-orange-800 mb-1">{item.name}</CardTitle>
                      <div className="flex items-center gap-3 flex-wrap">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{item.sevaTime}</span>
                        </div>
                        <Badge variant="outline" className="bg-orange-50 border-orange-200 text-orange-700 text-xs">
                          {item.sevaType}
                        </Badge>
                        {sevaType?.category && (
                          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100 text-xs">
                            {categoryLabels[sevaType.category]}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1 text-2xl font-bold text-orange-700">
                        <IndianRupee className="h-5 w-5" />
                        {item.amount}
                      </div>
                      {isPopular && (
                        <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0 gap-1">
                          <TrendingUp className="h-3 w-3" />
                          Popular
                        </Badge>
                      )}
                      {isNew && (
                        <Badge className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white border-0 gap-1">
                          <Sparkles className="h-3 w-3" />
                          New
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-3">
                    {item.instructions || "No special instructions provided."}
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6 md:w-48 flex md:flex-col gap-2 border-t md:border-t-0 md:border-l bg-gradient-to-br from-orange-50 to-amber-50">
              <Button
                variant="outline"
                onClick={() => setQuickViewSeva(item)}
                className="flex-1 md:flex-none gap-2 border-orange-200 text-orange-700 hover:bg-orange-100"
                data-testid={`button-quick-view-${item.id}`}
              >
                <Eye className="h-4 w-4" />
                Quick View
              </Button>
              <Link href={`/seva-booking/${item.id}`} className="flex-1 md:flex-none">
                <Button 
                  className="w-full bg-orange-600 hover:bg-orange-700 font-medium gap-2"
                  data-testid={`button-book-seva-${item.id}`}
                >
                  <Gift className="h-4 w-4" />
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      );
    }

    return (
      <Card 
        key={item.id} 
        className="hover:shadow-2xl transition-all duration-500 hover:border-orange-400 hover:scale-[1.03] bg-white flex flex-col overflow-hidden group border-2"
        data-testid={`card-seva-${item.id}`}
      >
        <div className="relative h-40 bg-gradient-to-br from-orange-400 via-amber-500 to-orange-600 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <ItemCategoryIcon className="h-20 w-20 text-white opacity-90 group-hover:scale-125 group-hover:rotate-6 transition-all duration-500" />
          <div className="absolute top-3 left-3 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className={`h-9 w-9 p-0 rounded-full shadow-xl backdrop-blur-sm transition-all duration-300 ${favorites.includes(item.id) ? 'bg-red-100 hover:bg-red-200 scale-110' : 'bg-white/95 hover:bg-white'}`}
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(item.id);
              }}
              data-testid={`button-favorite-${item.id}`}
            >
              <Heart className={`h-5 w-5 ${favorites.includes(item.id) ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="h-9 w-9 p-0 rounded-full bg-white/95 hover:bg-white shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-110"
              onClick={(e) => {
                e.preventDefault();
                shareSevaUrl(item.id);
              }}
              data-testid={`button-share-${item.id}`}
            >
              <Share2 className="h-5 w-5 text-gray-700" />
            </Button>
          </div>
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {isPopular && (
              <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 gap-1 shadow-xl px-3 py-1 font-semibold animate-pulse">
                <TrendingUp className="h-4 w-4" />
                Popular
              </Badge>
            )}
            {isNew && (
              <Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0 gap-1 shadow-xl px-3 py-1 font-semibold">
                <Sparkles className="h-4 w-4" />
                New
              </Badge>
            )}
          </div>
        </div>
        <CardHeader className="p-6 pb-4 bg-gradient-to-b from-orange-50/50 to-transparent">
          <CardTitle className="text-xl font-bold text-orange-900 line-clamp-2 min-h-[3.5rem] leading-tight">{item.name}</CardTitle>
          <div className="flex items-center gap-2 text-sm text-orange-700 mt-3 bg-orange-100 px-3 py-2 rounded-lg">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span className="truncate font-medium">{item.sevaTime}</span>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-2 flex-1 space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-orange-50 border-2 border-orange-300 text-orange-800 font-semibold px-3">
              {item.sevaType}
            </Badge>
            {sevaType?.category && (
              <Badge className="bg-gradient-to-r from-orange-500 to-amber-600 text-white hover:from-orange-600 hover:to-amber-700 px-3 font-semibold">
                {categoryLabels[sevaType.category]}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {item.instructions || "No special instructions provided."}
          </p>
          <div className="flex items-center gap-2 text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent pt-2">
            <IndianRupee className="h-7 w-7 text-orange-600" />
            <span>{item.amount}</span>
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex flex-col gap-3 border-t border-orange-100">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id={`compare-${item.id}`}
              checked={comparisonSevas.includes(item.id)}
              onChange={() => toggleComparison(item.id)}
              className="h-5 w-5 rounded border-2 border-orange-400 text-orange-600 focus:ring-2 focus:ring-orange-500"
              data-testid={`checkbox-compare-${item.id}`}
            />
            <label htmlFor={`compare-${item.id}`} className="text-sm text-muted-foreground cursor-pointer select-none font-medium">
              Add to comparison
            </label>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setQuickViewSeva(item)}
              className="flex-1 gap-2 border-2 border-orange-300 text-orange-700 hover:bg-orange-50 font-semibold h-11"
              data-testid={`button-quick-view-${item.id}`}
            >
              <Eye className="h-5 w-5" />
              Quick View
            </Button>
            <Link href={`/seva-booking/${item.id}`} className="flex-1">
              <Button 
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 font-bold gap-2 h-11 shadow-lg hover:shadow-xl transition-all duration-300"
                data-testid={`button-book-seva-${item.id}`}
              >
                <Gift className="h-5 w-5" />
                Book Now
              </Button>
            </Link>
          </div>
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      <div className="relative bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 py-12 md:py-20 mb-8 shadow-xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI0ZGRiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="container max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <div className="inline-flex items-center gap-3 mb-4 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
              <Sparkles className="h-6 w-6 animate-pulse" />
              <span className="text-sm font-semibold tracking-wide uppercase">Sacred Services</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-2xl">
              Online Temple Services
            </h1>
            <p className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto font-light leading-relaxed">
              Connect with the divine from anywhere through our comprehensive online services
            </p>
          </div>
        </div>
      </div>
      <div className="container py-0 max-w-7xl mx-auto px-4">

        {featuredSevas.length > 0 && (
          <div className="mb-12 -mt-20 relative z-20">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-3 mb-3 bg-gradient-to-r from-orange-100 to-amber-100 px-6 py-2 rounded-full border border-orange-200 shadow-sm">
                <Star className="h-5 w-5 text-orange-600 fill-orange-600 animate-pulse" />
                <h2 className="text-lg font-bold text-orange-800 tracking-wide">FEATURED SEVAS</h2>
              </div>
              <p className="text-muted-foreground">Most sought-after spiritual services</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredSevas.map(seva => {
                const sevaType = seva.sevaTypeId ? sevaTypeMap.get(seva.sevaTypeId) : null;
                const Icon = sevaType?.category ? categoryIcons[sevaType.category] || Star : Star;
                return (
                  <Card key={seva.id} className="relative bg-white border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400/20 to-transparent rounded-bl-full"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 to-amber-50/50"></div>
                    <CardHeader className="relative pb-4 pt-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0 shadow-md px-3 py-1">
                          <Star className="h-3 w-3 mr-1 inline" />
                          Featured
                        </Badge>
                      </div>
                      <CardTitle className="text-2xl font-bold text-orange-900 line-clamp-2 leading-tight">{seva.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="relative pb-4">
                      <div className="flex items-center gap-2 text-sm text-orange-700 mb-4 bg-orange-50 px-3 py-2 rounded-lg">
                        <Clock className="h-4 w-4" />
                        <span className="font-medium">{seva.sevaTime}</span>
                      </div>
                      <div className="flex items-center gap-2 text-4xl font-bold text-orange-600 mb-1">
                        <IndianRupee className="h-8 w-8" />
                        {seva.amount}
                      </div>
                      <p className="text-xs text-muted-foreground">{seva.sevaType}</p>
                    </CardContent>
                    <CardFooter className="relative pt-0 pb-6">
                      <Link href={`/seva-booking/${seva.id}`} className="w-full">
                        <Button className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold py-6 shadow-lg hover:shadow-xl transition-all duration-300">
                          <Gift className="h-5 w-5 mr-2" />
                          Book This Seva
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        <div className="mb-10 space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-orange-800 mb-2 flex items-center gap-2">
              <LayoutGrid className="h-6 w-6" />
              Browse by Category
            </h3>
            <p className="text-muted-foreground mb-5">Select a category to view specific sevas</p>
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-3 bg-transparent p-0">
                <TabsTrigger 
                  value="all" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-amber-600 data-[state=active]:text-white data-[state=active]:shadow-lg bg-white border-2 border-orange-200 hover:border-orange-300 h-auto py-4 px-4 transition-all duration-300"
                  data-testid="tab-category-all"
                >
                  <div className="flex flex-col items-center gap-2 w-full">
                    <LayoutGrid className="h-6 w-6" />
                    <div className="text-center w-full">
                      <div className="font-semibold text-sm">All Sevas</div>
                      <div className="text-xs opacity-80 mt-1">{sevaItems.length} total</div>
                    </div>
                  </div>
                </TabsTrigger>
                {Object.entries(categoryLabels).map(([key, label]) => {
                  const Icon = categoryIcons[key];
                  const count = categoryStats[key] || 0;
                  return (
                    <TabsTrigger 
                      key={key} 
                      value={key}
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-600 data-[state=active]:to-amber-600 data-[state=active]:text-white data-[state=active]:shadow-lg bg-white border-2 border-orange-200 hover:border-orange-300 h-auto py-4 px-4 transition-all duration-300"
                      data-testid={`tab-category-${key}`}
                    >
                      <div className="flex flex-col items-center gap-2 w-full">
                        <Icon className="h-6 w-6" />
                        <div className="text-center w-full">
                          <div className="font-semibold text-sm">{label}</div>
                          <div className="text-xs opacity-80 mt-1">{count} seva{count !== 1 ? 's' : ''}</div>
                        </div>
                      </div>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </Tabs>
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-white p-6 rounded-2xl shadow-md border-2 border-orange-100">
            <div className="flex-1 w-full md:max-w-lg">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-orange-400" />
                <Input
                  placeholder="Search sevas by name, type, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-12 h-12 border-2 border-orange-200 focus-visible:ring-2 focus-visible:ring-orange-500 rounded-xl text-base"
                  data-testid="input-search-seva"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="button-clear-search"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-2 flex-wrap items-center">
              <div className="flex gap-1 bg-orange-100 p-1 rounded-lg">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-orange-600 hover:bg-orange-700" : "hover:bg-orange-200"}
                  data-testid="button-view-grid"
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-orange-600 hover:bg-orange-700" : "hover:bg-orange-200"}
                  data-testid="button-view-list"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>

              <Button
                variant="outline"
                onClick={() => setShowStats(true)}
                className="gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
                data-testid="button-show-statistics"
              >
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Stats</span>
              </Button>

              {comparisonSevas.length > 0 && (
                <Button
                  onClick={() => setShowComparison(true)}
                  className="gap-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 relative"
                  data-testid="button-show-comparison"
                >
                  <Scale className="h-4 w-4" />
                  Compare ({comparisonSevas.length})
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-red-500 text-white text-xs border-2 border-white">
                    {comparisonSevas.length}
                  </Badge>
                </Button>
              )}

              {favorites.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory("all");
                    const favSevas = sevaItems.filter(s => favorites.includes(s.id));
                    if (favSevas.length > 0) {
                      toast({
                        title: "Favorites filter",
                        description: `Showing ${favSevas.length} favorited sevas`,
                      });
                    }
                  }}
                  className="gap-2 border-red-200 text-red-600 hover:bg-red-50"
                  data-testid="button-show-favorites"
                >
                  <Heart className="h-4 w-4 fill-red-500" />
                  <span className="hidden sm:inline">{favorites.length}</span>
                </Button>
              )}

              <Button
                variant={showFilters ? "default" : "outline"}
                onClick={() => setShowFilters(!showFilters)}
                className={showFilters ? "gap-2 bg-orange-600 hover:bg-orange-700" : "gap-2 border-orange-200"}
                data-testid="button-toggle-filters"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
                {hasActiveFilters && ` (${[searchQuery, selectedDate, priceRange !== "all", sortBy !== "name", selectedCategory !== "all"].filter(Boolean).length})`}
              </Button>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="gap-2 hover:bg-orange-50"
                  data-testid="button-clear-all-filters"
                >
                  <X className="h-4 w-4" />
                  <span className="hidden sm:inline">Clear All</span>
                </Button>
              )}
            </div>
          </div>

          {showFilters && (
            <Card className="p-6 border-2 border-orange-200 shadow-lg bg-gradient-to-br from-white to-orange-50/30">
              <div className="flex items-center gap-2 mb-5">
                <SlidersHorizontal className="h-5 w-5 text-orange-600" />
                <h4 className="font-bold text-orange-800 text-lg">Advanced Filters</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="price-filter" className="flex items-center gap-2 text-orange-800 font-semibold">
                    <IndianRupee className="h-4 w-4" />
                    Price Range
                  </Label>
                  <Select value={priceRange} onValueChange={setPriceRange}>
                    <SelectTrigger id="price-filter" className="border-2 border-orange-200 h-11" data-testid="select-price">
                      <SelectValue placeholder="All Prices" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="0-500">₹0 - ₹500</SelectItem>
                      <SelectItem value="500-1000">₹500 - ₹1,000</SelectItem>
                      <SelectItem value="1000-2000">₹1,000 - ₹2,000</SelectItem>
                      <SelectItem value="2000+">₹2,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="date-filter" className="flex items-center gap-2 text-orange-800 font-semibold">
                    <Calendar className="h-4 w-4" />
                    Date
                  </Label>
                  <Input
                    id="date-filter"
                    type="date"
                    className="border-2 border-orange-200 h-11"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    data-testid="input-date"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="sort-filter" className="flex items-center gap-2 text-orange-800 font-semibold">
                    <ArrowUpDown className="h-4 w-4" />
                    Sort By
                  </Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger id="sort-filter" className="border-2 border-orange-200 h-11" data-testid="select-sort">
                      <SelectValue placeholder="Sort by..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="name">Name (A-Z)</SelectItem>
                      <SelectItem value="price-low">Price (Low to High)</SelectItem>
                      <SelectItem value="price-high">Price (High to Low)</SelectItem>
                      <SelectItem value="time">Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-12">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-orange-600 border-r-transparent"></div>
              <p className="mt-4 text-muted-foreground text-lg">Loading seva items...</p>
            </div>
          ) : selectedCategory === "all" && Object.keys(sevasByCategory).length > 0 ? (
            Object.entries(sevasByCategory).map(([category, categorySevas]) => {
              const CategoryIcon = categoryIcons[category] || Sun;
              const isDailyPooja = category === "daily_pooja";
              const displayItems = isDailyPooja ? dailyPoojaGroups : categorySevas;
              const countLabel = isDailyPooja 
                ? `${dailyPoojaGroups.length} ${dailyPoojaGroups.length === 1 ? 'group' : 'groups'}`
                : `${categorySevas.length} ${categorySevas.length === 1 ? 'seva' : 'sevas'}`;
              
              return (
                <div key={category} className="space-y-6">
                  <div className="flex items-center justify-between bg-gradient-to-r from-orange-100/50 via-amber-50/50 to-transparent p-5 rounded-2xl border-l-4 border-orange-500">
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-lg">
                        <CategoryIcon className="h-9 w-9" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-orange-900 mb-1">{categoryLabels[category]}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <span>{categoryDescriptions[category]}</span>
                          <span className="text-orange-600 font-semibold">• {countLabel}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={viewMode === "grid" 
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                    : "flex flex-col gap-4"
                  }>
                    {isDailyPooja 
                      ? dailyPoojaGroups.map(renderGroupCard)
                      : categorySevas.map(renderSevaCard)
                    }
                  </div>
                </div>
              );
            })
          ) : selectedCategory === "daily_pooja" && dailyPoojaGroups.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-orange-700">
                    <Sun className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-orange-800">
                      {categoryLabels["daily_pooja"]}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {categoryDescriptions["daily_pooja"]} • {dailyPoojaGroups.length} {dailyPoojaGroups.length === 1 ? 'group' : 'groups'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dailyPoojaGroups.map(renderGroupCard)}
              </div>
            </div>
          ) : filteredAndSortedSevas.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-orange-700">
                    {selectedCategory !== "all" && (() => {
                      const Icon = categoryIcons[selectedCategory];
                      return Icon && <Icon className="h-7 w-7" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-orange-800">
                      {selectedCategory !== "all" ? categoryLabels[selectedCategory] : "All Sevas"}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedCategory !== "all" && categoryDescriptions[selectedCategory]} 
                      {filteredAndSortedSevas.length} {filteredAndSortedSevas.length === 1 ? 'seva' : 'sevas'} found
                    </p>
                  </div>
                </div>
              </div>

              <div className={viewMode === "grid" 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                : "flex flex-col gap-4"
              }>
                {filteredAndSortedSevas.map(renderSevaCard)}
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white rounded-lg p-8 shadow-sm border border-orange-100 max-w-md mx-auto">
                <Church className="h-16 w-16 text-orange-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Sevas Found</h3>
                <p className="text-muted-foreground mb-2">
                  {searchQuery 
                    ? `No sevas match your search "${searchQuery}"`
                    : "No seva items available at the moment."
                  }
                </p>
                <p className="text-sm text-orange-600">
                  {hasActiveFilters 
                    ? "Try adjusting your filters or search criteria."
                    : "Please check back later or contact the temple administration."
                  }
                </p>
                {hasActiveFilters && (
                  <Button
                    onClick={clearFilters}
                    variant="outline"
                    className="mt-4 border-orange-200 text-orange-700 hover:bg-orange-50"
                    data-testid="button-clear-filters-empty"
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        <section className="mt-16 space-y-6">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-orange-800 mb-2">Other Temple Services</h3>
            <p className="text-muted-foreground">Explore additional ways to connect with the temple</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ServiceCard
              title="Temple Schedule"
              description="View upcoming festivals, events, and daily rituals at the temple"
              icon={CalendarDays}
              href="/schedule"
            />
            <ServiceCard
              title="Digital Library"
              description="Access sacred texts, religious literature, and recorded discourses"
              icon={FileText}
              href="/library"
            />
            <ServiceCard
              title="Live Stream"
              description="Watch live temple ceremonies and special events"
              icon={Building}
              href="/live-stream"
            />
            <ServiceCard
              title="Donations"
              description="Support the temple through online donations"
              icon={Heart}
              href="/donations"
            />
          </div>
        </section>
      </div>

      <Dialog open={!!quickViewSeva} onOpenChange={() => setQuickViewSeva(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-orange-800 flex items-center gap-3">
              {quickViewSeva?.sevaTypeId && (() => {
                const sevaType = sevaTypeMap.get(quickViewSeva.sevaTypeId);
                const Icon = sevaType?.category ? categoryIcons[sevaType.category] || Info : Info;
                return <Icon className="h-6 w-6" />;
              })()}
              {quickViewSeva?.name}
            </DialogTitle>
            <DialogDescription>
              Quick preview of seva details
            </DialogDescription>
          </DialogHeader>
          {quickViewSeva && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Seva Time</Label>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Clock className="h-4 w-4 text-orange-600" />
                    {quickViewSeva.sevaTime}
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Amount</Label>
                  <div className="flex items-center gap-1 text-xl font-bold text-orange-700">
                    <IndianRupee className="h-5 w-5" />
                    {quickViewSeva.amount}
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Duration</Label>
                  <Badge variant="outline" className="bg-orange-50 border-orange-200 text-orange-700">
                    {quickViewSeva.sevaType}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Category</Label>
                  {quickViewSeva.sevaTypeId && (() => {
                    const sevaType = sevaTypeMap.get(quickViewSeva.sevaTypeId);
                    return sevaType?.category ? (
                      <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                        {categoryLabels[sevaType.category]}
                      </Badge>
                    ) : null;
                  })()}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Instructions</Label>
                <p className="text-sm text-muted-foreground p-4 bg-orange-50 rounded-lg border border-orange-100">
                  {quickViewSeva.instructions || "No special instructions provided."}
                </p>
              </div>

              {(() => {
                const relatedSevas = getRelatedSevas(quickViewSeva);
                return relatedSevas.length > 0 && (
                  <div className="space-y-3 pt-4 border-t">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-orange-600" />
                      You Might Also Like
                    </Label>
                    <div className="grid grid-cols-1 gap-2">
                      {relatedSevas.map(related => (
                        <Card key={related.id} className="p-3 hover:shadow-md transition-all hover:border-orange-200 cursor-pointer" onClick={() => setQuickViewSeva(related)}>
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex-1">
                              <div className="font-medium text-sm text-orange-800">{related.name}</div>
                              <div className="text-xs text-muted-foreground">{related.sevaTime}</div>
                            </div>
                            <div className="flex items-center gap-1 font-bold text-orange-700">
                              <IndianRupee className="h-3.5 w-3.5" />
                              {related.amount}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setQuickViewSeva(null)}
              className="border-orange-200"
            >
              Close
            </Button>
            {quickViewSeva && (
              <>
                <Button
                  variant="outline"
                  onClick={() => {
                    shareSevaUrl(quickViewSeva.id);
                    setQuickViewSeva(null);
                  }}
                  className="gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
                <Link href={`/seva-booking/${quickViewSeva.id}`}>
                  <Button className="bg-orange-600 hover:bg-orange-700 gap-2">
                    <Gift className="h-4 w-4" />
                    Book This Seva
                  </Button>
                </Link>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Share2 className="h-5 w-5 text-orange-600" />
              Share Seva
            </DialogTitle>
            <DialogDescription>
              Share this seva with friends and family
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input 
                value={shareSevaId ? `${window.location.origin}/seva-booking/${shareSevaId}` : ""}
                readOnly
                className="flex-1"
              />
              <Button onClick={copyShareLink} variant="outline" size="icon">
                {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <div className="flex gap-2">
              <Button onClick={shareWhatsApp} className="flex-1 gap-2 bg-green-600 hover:bg-green-700">
                <SiWhatsapp className="h-5 w-5" />
                WhatsApp
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showComparison} onOpenChange={setShowComparison}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-orange-600" />
              Compare Sevas ({comparisonSevas.length}/3)
            </DialogTitle>
            <DialogDescription>
              Side-by-side comparison of selected sevas
            </DialogDescription>
          </DialogHeader>
          {comparisonSevas.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-semibold text-orange-800">Feature</th>
                    {comparisonSevas.map(id => {
                      const seva = sevaItems.find(s => s.id === id);
                      return seva && (
                        <th key={id} className="p-3 text-left">
                          <div className="font-semibold text-orange-800">{seva.name}</div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-orange-50">
                    <td className="p-3 font-medium">Amount</td>
                    {comparisonSevas.map(id => {
                      const seva = sevaItems.find(s => s.id === id);
                      return seva && (
                        <td key={id} className="p-3">
                          <div className="flex items-center gap-1 font-bold text-orange-700">
                            <IndianRupee className="h-4 w-4" />
                            {seva.amount}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="border-b hover:bg-orange-50">
                    <td className="p-3 font-medium">Time</td>
                    {comparisonSevas.map(id => {
                      const seva = sevaItems.find(s => s.id === id);
                      return seva && <td key={id} className="p-3">{seva.sevaTime}</td>;
                    })}
                  </tr>
                  <tr className="border-b hover:bg-orange-50">
                    <td className="p-3 font-medium">Type</td>
                    {comparisonSevas.map(id => {
                      const seva = sevaItems.find(s => s.id === id);
                      return seva && <td key={id} className="p-3">{seva.sevaType}</td>;
                    })}
                  </tr>
                  <tr className="border-b hover:bg-orange-50">
                    <td className="p-3 font-medium">Category</td>
                    {comparisonSevas.map(id => {
                      const seva = sevaItems.find(s => s.id === id);
                      const sevaType = seva?.sevaTypeId ? sevaTypeMap.get(seva.sevaTypeId) : null;
                      return seva && (
                        <td key={id} className="p-3">
                          {sevaType?.category ? categoryLabels[sevaType.category] : "-"}
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="border-b hover:bg-orange-50">
                    <td className="p-3 font-medium">Instructions</td>
                    {comparisonSevas.map(id => {
                      const seva = sevaItems.find(s => s.id === id);
                      return seva && (
                        <td key={id} className="p-3 text-xs text-muted-foreground max-w-xs">
                          {seva.instructions || "No special instructions"}
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="hover:bg-orange-50">
                    <td className="p-3 font-medium">Action</td>
                    {comparisonSevas.map(id => {
                      const seva = sevaItems.find(s => s.id === id);
                      return seva && (
                        <td key={id} className="p-3">
                          <Link href={`/seva-booking/${id}`}>
                            <Button size="sm" className="bg-orange-600 hover:bg-orange-700 w-full">
                              Book Now
                            </Button>
                          </Link>
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              Select sevas to compare by checking the "Compare" checkbox on seva cards
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setComparisonSevas([])}>Clear All</Button>
            <Button onClick={() => setShowComparison(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showStats} onOpenChange={setShowStats}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-orange-600" />
              Seva Statistics & Insights
            </DialogTitle>
            <DialogDescription>
              Overview of available sevas and your favorites
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Card className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
              <div className="text-2xl font-bold text-orange-800">{statistics.total}</div>
              <div className="text-sm text-muted-foreground">Total Sevas</div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <div className="text-2xl font-bold text-green-800 flex items-center gap-1">
                <IndianRupee className="h-5 w-5" />
                {statistics.avgPrice}
              </div>
              <div className="text-sm text-muted-foreground">Avg Price</div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
              <div className="text-2xl font-bold text-blue-800">{statistics.popular}</div>
              <div className="text-sm text-muted-foreground">Popular Sevas</div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
              <div className="text-2xl font-bold text-purple-800">{statistics.affordable}</div>
              <div className="text-sm text-muted-foreground">Affordable</div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-red-50 to-pink-50 border-red-200">
              <div className="text-2xl font-bold text-red-800">{statistics.favorites}</div>
              <div className="text-sm text-muted-foreground">Your Favorites</div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
              <div className="text-2xl font-bold text-amber-800 flex items-center gap-1">
                <IndianRupee className="h-5 w-5" />
                {statistics.highest}
              </div>
              <div className="text-sm text-muted-foreground">Highest Price</div>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
