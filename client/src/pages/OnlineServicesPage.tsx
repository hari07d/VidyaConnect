import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { useState, useMemo } from "react";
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
  LayoutGrid
} from "lucide-react";
import type { SevaItem, SevaType } from "@shared/schema";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("name");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [quickViewSeva, setQuickViewSeva] = useState<SevaItem | null>(null);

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

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedDate("");
    setPriceRange("all");
    setSortBy("name");
    setSelectedCategory("all");
  };

  const hasActiveFilters = searchQuery || selectedDate || priceRange !== "all" || sortBy !== "name" || selectedCategory !== "all";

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
        className="hover:shadow-xl transition-all duration-300 hover:border-orange-300 hover:scale-[1.02] bg-white flex flex-col overflow-hidden group"
        data-testid={`card-seva-${item.id}`}
      >
        <div className="relative h-32 bg-gradient-to-br from-orange-100 via-amber-100 to-orange-200 flex items-center justify-center overflow-hidden">
          <ItemCategoryIcon className="h-16 w-16 text-orange-600 opacity-80 group-hover:scale-110 transition-transform duration-300" />
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            {isPopular && (
              <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0 gap-1 shadow-lg">
                <TrendingUp className="h-3 w-3" />
                Popular
              </Badge>
            )}
            {isNew && (
              <Badge className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white border-0 gap-1 shadow-lg">
                <Sparkles className="h-3 w-3" />
                New
              </Badge>
            )}
          </div>
        </div>
        <CardHeader className="p-5 pb-3">
          <CardTitle className="text-xl font-semibold text-orange-800 line-clamp-2 min-h-[3.5rem]">{item.name}</CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{item.sevaTime}</span>
          </div>
        </CardHeader>
        <CardContent className="p-5 pt-2 flex-1">
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="outline" className="bg-orange-50 border-orange-200 text-orange-700 font-medium">
              {item.sevaType}
            </Badge>
            {sevaType?.category && (
              <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                {categoryLabels[sevaType.category]}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
            {item.instructions || "No special instructions provided."}
          </p>
          <div className="flex items-center gap-1 text-2xl font-bold text-orange-700 mt-auto">
            <IndianRupee className="h-5 w-5" />
            <span>{item.amount}</span>
          </div>
        </CardContent>
        <CardFooter className="p-5 pt-0 flex gap-2">
          <Button
            variant="outline"
            onClick={() => setQuickViewSeva(item)}
            className="flex-1 gap-2 border-orange-200 text-orange-700 hover:bg-orange-50"
            data-testid={`button-quick-view-${item.id}`}
          >
            <Eye className="h-4 w-4" />
            View
          </Button>
          <Link href={`/seva-booking/${item.id}`} className="flex-1">
            <Button 
              className="w-full bg-orange-600 hover:bg-orange-700 font-medium gap-2"
              data-testid={`button-book-seva-${item.id}`}
            >
              <Gift className="h-4 w-4" />
              Book
            </Button>
          </Link>
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-amber-50">
      <div className="container py-8 max-w-7xl mx-auto px-4">
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-800 mb-3 flex items-center justify-center gap-3">
            <Sparkles className="h-10 w-10 text-orange-600" />
            Online Temple Services
          </h1>
          <p className="text-muted-foreground text-lg">Connect with the divine from anywhere through our comprehensive online services</p>
        </div>

        {featuredSevas.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Star className="h-5 w-5 text-orange-600 fill-orange-600" />
              <h2 className="text-xl font-bold text-orange-800">Featured Sevas</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredSevas.map(seva => {
                const sevaType = seva.sevaTypeId ? sevaTypeMap.get(seva.sevaTypeId) : null;
                const Icon = sevaType?.category ? categoryIcons[sevaType.category] || Star : Star;
                return (
                  <Card key={seva.id} className="bg-gradient-to-br from-orange-600 to-amber-700 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="h-12 w-12 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-sm">
                          <Icon className="h-6 w-6" />
                        </div>
                        <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                          Featured
                        </Badge>
                      </div>
                      <CardTitle className="text-white line-clamp-2">{seva.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="pb-3">
                      <div className="flex items-center gap-2 text-sm text-white/80 mb-3">
                        <Clock className="h-4 w-4" />
                        <span>{seva.sevaTime}</span>
                      </div>
                      <div className="flex items-center gap-1 text-3xl font-bold">
                        <IndianRupee className="h-6 w-6" />
                        {seva.amount}
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Link href={`/seva-booking/${seva.id}`} className="w-full">
                        <Button className="w-full bg-white text-orange-700 hover:bg-orange-50 font-medium">
                          Book Now
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        <div className="mb-8 space-y-4">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-2 bg-transparent p-0">
              <TabsTrigger 
                value="all" 
                className="data-[state=active]:bg-orange-600 data-[state=active]:text-white border border-orange-200 h-auto py-3 px-4"
                data-testid="tab-category-all"
              >
                <div className="flex items-center gap-2">
                  <LayoutGrid className="h-4 w-4" />
                  <div className="text-left">
                    <div className="font-medium">All Sevas</div>
                    <div className="text-xs opacity-80">{sevaItems.length} total</div>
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
                    className="data-[state=active]:bg-orange-600 data-[state=active]:text-white border border-orange-200 h-auto py-3 px-4"
                    data-testid={`tab-category-${key}`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <div className="text-left">
                        <div className="font-medium">{label}</div>
                        <div className="text-xs opacity-80">{count} seva{count !== 1 ? 's' : ''}</div>
                      </div>
                    </div>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>

          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-orange-100">
            <div className="flex-1 w-full md:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search sevas by name, type, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-9 border-orange-200 focus-visible:ring-orange-500"
                  data-testid="input-search-seva"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    data-testid="button-clear-search"
                  >
                    <X className="h-4 w-4" />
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
                variant={showFilters ? "default" : "outline"}
                onClick={() => setShowFilters(!showFilters)}
                className={showFilters ? "gap-2 bg-orange-600 hover:bg-orange-700" : "gap-2 border-orange-200"}
                data-testid="button-toggle-filters"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters {hasActiveFilters && `(${[searchQuery, selectedDate, priceRange !== "all", sortBy !== "name", selectedCategory !== "all"].filter(Boolean).length})`}
              </Button>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="gap-2 hover:bg-orange-50"
                  data-testid="button-clear-all-filters"
                >
                  <X className="h-4 w-4" />
                  Clear All
                </Button>
              )}
            </div>
          </div>

          {showFilters && (
            <Card className="p-5 border-orange-200 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price-filter" className="flex items-center gap-2 text-orange-800">
                    <IndianRupee className="h-4 w-4" />
                    Price Range
                  </Label>
                  <Select value={priceRange} onValueChange={setPriceRange}>
                    <SelectTrigger id="price-filter" className="border-orange-200" data-testid="select-price">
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

                <div className="space-y-2">
                  <Label htmlFor="date-filter" className="flex items-center gap-2 text-orange-800">
                    <Calendar className="h-4 w-4" />
                    Date
                  </Label>
                  <Input
                    id="date-filter"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="border-orange-200"
                    data-testid="input-date"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sort-filter" className="flex items-center gap-2 text-orange-800">
                    <ArrowUpDown className="h-4 w-4" />
                    Sort By
                  </Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger id="sort-filter" className="border-orange-200" data-testid="select-sort">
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
              return (
                <div key={category} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-orange-700">
                        <CategoryIcon className="h-7 w-7" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-orange-800">{categoryLabels[category]}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {categoryDescriptions[category]} • {categorySevas.length} {categorySevas.length === 1 ? 'seva' : 'sevas'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={viewMode === "grid" 
                    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                    : "flex flex-col gap-4"
                  }>
                    {categorySevas.map(renderSevaCard)}
                  </div>
                </div>
              );
            })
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
              <Link href={`/seva-booking/${quickViewSeva.id}`}>
                <Button className="bg-orange-600 hover:bg-orange-700 gap-2">
                  <Gift className="h-4 w-4" />
                  Book This Seva
                </Button>
              </Link>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
