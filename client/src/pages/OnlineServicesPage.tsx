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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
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
  Flower,
  Sun,
  Moon,
  Crown,
  Sparkles,
  BookOpen,
  Wheat,
  Flower2,
  Search,
  Filter,
  SlidersHorizontal,
  X,
  Calendar,
  IndianRupee,
  ArrowUpDown
} from "lucide-react";
import type { SevaItem, HeroImage, SevaType } from "@shared/schema";
import HeroSection from "@/components/HeroSection";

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

export default function OnlineServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("name");
  const [showFilters, setShowFilters] = useState(false);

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
  
  const { data: heroImages = [], isLoading: isLoadingHeroImages } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images", "services"],
    queryFn: async () => {
      const res = await fetch("/api/hero-images?page=services");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      const data = await res.json();
      
      if (data.length === 0) {
        const sevaRes = await fetch("/api/hero-images?page=seva");
        if (sevaRes.ok) {
          return await sevaRes.json();
        }
      }
      
      return data;
    },
  });

  const sevaTypeMap = useMemo(() => {
    const map = new Map<number, SevaType>();
    sevaTypes.forEach(type => map.set(type.id, type));
    return map;
  }, [sevaTypes]);
  
  const sevaItems = useMemo(() => {
    return allSevaItems.filter(item => enabledGroupIds.has(item.groupId));
  }, [allSevaItems, enabledGroupIds]);

  const categoriesWithCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: sevaItems.length,
      daily_pooja: 0,
      vedic_chanting: 0,
      annadana: 0,
      special_occasion: 0,
    };

    sevaItems.forEach(item => {
      if (item.sevaTypeId) {
        const sevaType = sevaTypeMap.get(item.sevaTypeId);
        if (sevaType?.category) {
          counts[sevaType.category] = (counts[sevaType.category] || 0) + 1;
        }
      }
    });

    return counts;
  }, [sevaItems, sevaTypeMap]);

  const filteredAndSortedSevas = useMemo(() => {
    let filtered = [...sevaItems];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.sevaType?.toLowerCase().includes(query) ||
        item.instructions?.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(item => {
        if (!item.sevaTypeId) return false;
        const sevaType = sevaTypeMap.get(item.sevaTypeId);
        return sevaType?.category === selectedCategory;
      });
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
  }, [sevaItems, searchQuery, selectedCategory, priceRange, sortBy, sevaTypeMap]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedDate("");
    setPriceRange("all");
    setSortBy("name");
  };

  const hasActiveFilters = searchQuery || selectedCategory !== "all" || selectedDate || priceRange !== "all" || sortBy !== "name";

  return (
    <div className="min-h-screen bg-amber-50">
      {isLoadingHeroImages ? (
        <div className="animate-pulse h-[30vh] bg-gray-300"></div>
      ) : heroImages.length > 0 ? (
        <HeroSection
          title="Online Temple Services"
          subtitle="Connect with the divine from anywhere through our comprehensive online services"
          images={heroImages}
          height="sm"
          showButton={false}
        />
      ) : (
        <HeroSection
          title="Online Temple Services"
          subtitle="Connect with the divine from anywhere through our comprehensive online services"
          imageUrl="/attached_assets/FB_IMG_1621519563855.jpg"
          height="sm"
          showButton={false}
        />
      )}

      <div className="container py-8 max-w-7xl mx-auto px-4">
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex-1 w-full md:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search sevas by name, type, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-9"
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

            <div className="flex gap-2 flex-wrap">
              <Button
                variant={showFilters ? "default" : "outline"}
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2"
                data-testid="button-toggle-filters"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters {hasActiveFilters && `(${[searchQuery, selectedCategory !== "all", selectedDate, priceRange !== "all", sortBy !== "name"].filter(Boolean).length})`}
              </Button>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="gap-2"
                  data-testid="button-clear-all-filters"
                >
                  <X className="h-4 w-4" />
                  Clear All
                </Button>
              )}
            </div>
          </div>

          {showFilters && (
            <Card className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category-filter" className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Category
                  </Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger id="category-filter" data-testid="select-category">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories ({categoriesWithCounts.all})</SelectItem>
                      <SelectItem value="daily_pooja">Daily Pooja ({categoriesWithCounts.daily_pooja})</SelectItem>
                      <SelectItem value="vedic_chanting">Vedic Chanting ({categoriesWithCounts.vedic_chanting})</SelectItem>
                      <SelectItem value="annadana">Annadana ({categoriesWithCounts.annadana})</SelectItem>
                      <SelectItem value="special_occasion">Special Occasion ({categoriesWithCounts.special_occasion})</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price-filter" className="flex items-center gap-2">
                    <IndianRupee className="h-4 w-4" />
                    Price Range
                  </Label>
                  <Select value={priceRange} onValueChange={setPriceRange}>
                    <SelectTrigger id="price-filter" data-testid="select-price">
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
                  <Label htmlFor="date-filter" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Date
                  </Label>
                  <Input
                    id="date-filter"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    data-testid="input-date"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sort-filter" className="flex items-center gap-2">
                    <ArrowUpDown className="h-4 w-4" />
                    Sort By
                  </Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger id="sort-filter" data-testid="select-sort">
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

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="space-y-8">
          <TabsList className="w-full grid grid-cols-2 md:grid-cols-5 h-auto">
            <TabsTrigger value="all" className="flex flex-col gap-1 py-2" data-testid="tab-all">
              <Sparkles className="h-4 w-4" />
              <span>All Services</span>
              <Badge variant="secondary" className="text-xs">{categoriesWithCounts.all}</Badge>
            </TabsTrigger>
            <TabsTrigger value="daily_pooja" className="flex flex-col gap-1 py-2" data-testid="tab-daily-pooja">
              <Sun className="h-4 w-4" />
              <span>Daily Pooja</span>
              <Badge variant="secondary" className="text-xs">{categoriesWithCounts.daily_pooja}</Badge>
            </TabsTrigger>
            <TabsTrigger value="vedic_chanting" className="flex flex-col gap-1 py-2" data-testid="tab-vedic-chanting">
              <BookOpen className="h-4 w-4" />
              <span>Vedic Chanting</span>
              <Badge variant="secondary" className="text-xs">{categoriesWithCounts.vedic_chanting}</Badge>
            </TabsTrigger>
            <TabsTrigger value="annadana" className="flex flex-col gap-1 py-2" data-testid="tab-annadana">
              <Wheat className="h-4 w-4" />
              <span>Annadana</span>
              <Badge variant="secondary" className="text-xs">{categoriesWithCounts.annadana}</Badge>
            </TabsTrigger>
            <TabsTrigger value="special_occasion" className="flex flex-col gap-1 py-2" data-testid="tab-special-occasion">
              <Crown className="h-4 w-4" />
              <span>Special Occasion</span>
              <Badge variant="secondary" className="text-xs">{categoriesWithCounts.special_occasion}</Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-orange-800">
                  {selectedCategory === "all" ? "All Sevas" : categoryLabels[selectedCategory]}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Showing {filteredAndSortedSevas.length} {filteredAndSortedSevas.length === 1 ? 'seva' : 'sevas'}
                  {searchQuery && ` matching "${searchQuery}"`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                <div className="col-span-full text-center py-12">
                  <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-orange-600 border-r-transparent"></div>
                  <p className="mt-4 text-muted-foreground">Loading seva items...</p>
                </div>
              ) : filteredAndSortedSevas.length > 0 ? (
                filteredAndSortedSevas.map((item) => {
                  const sevaType = item.sevaTypeId ? sevaTypeMap.get(item.sevaTypeId) : null;
                  const CategoryIcon = sevaType?.category ? categoryIcons[sevaType.category] || Sun : Sun;
                  
                  return (
                    <Card 
                      key={item.id} 
                      className="hover:shadow-lg transition-all duration-300 hover:border-orange-300 bg-white flex flex-col"
                      data-testid={`card-seva-${item.id}`}
                    >
                      <CardHeader className="p-5 pb-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center text-orange-700">
                            <CategoryIcon className="h-6 w-6" />
                          </div>
                          {sevaType?.category && (
                            <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                              {categoryLabels[sevaType.category]}
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl font-semibold text-orange-800">{item.name}</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Clock className="h-4 w-4" />
                          <span>{item.sevaTime}</span>
                        </div>
                      </CardHeader>
                      <CardContent className="p-5 pt-2 flex-1">
                        <div className="flex justify-between items-center mb-3">
                          <Badge variant="outline" className="bg-orange-50 border-orange-200 text-orange-700 font-medium">
                            {item.sevaType}
                          </Badge>
                          <div className="flex items-center gap-1 text-lg font-bold text-orange-700">
                            <IndianRupee className="h-4 w-4" />
                            {item.amount}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {item.instructions || "No special instructions provided."}
                        </p>
                      </CardContent>
                      <CardFooter className="p-5 pt-0">
                        <Link href={`/seva-booking/${item.id}`} className="w-full">
                          <Button 
                            className="w-full bg-orange-600 hover:bg-orange-700 font-medium"
                            data-testid={`button-book-seva-${item.id}`}
                          >
                            Book Now
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  );
                })
              ) : (
                <div className="col-span-full text-center py-16">
                  <div className="bg-white rounded-lg p-8 shadow-sm border border-orange-100 max-w-md mx-auto">
                    <Church className="h-16 w-16 text-orange-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Sevas Found</h3>
                    <p className="text-muted-foreground mb-2">
                      {searchQuery 
                        ? `No sevas match your search "${searchQuery}"`
                        : "No seva items available in this category at the moment."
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
                        className="mt-4"
                        data-testid="button-clear-filters-empty"
                      >
                        Clear Filters
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <section className="mt-12 space-y-6">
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
    </div>
  );
}
