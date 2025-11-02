import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { type SevaType } from "@shared/schema";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Church, 
  Clock, 
  Search, 
  Filter,
  Calendar,
  IndianRupee,
  Sparkles,
  TrendingUp,
  Info
} from "lucide-react";

const statusConfig = {
  available: { 
    label: "Available", 
    color: "bg-emerald-100 text-emerald-800 border-emerald-200", 
    dotColor: "bg-emerald-500" 
  },
  quota_full: { 
    label: "Quota Full", 
    color: "bg-red-100 text-red-800 border-red-200", 
    dotColor: "bg-red-500" 
  },
  quota_not_released: { 
    label: "Not Released", 
    color: "bg-blue-100 text-blue-800 border-blue-200", 
    dotColor: "bg-blue-500" 
  },
  filling_fast: { 
    label: "Filling Fast", 
    color: "bg-amber-100 text-amber-800 border-amber-200", 
    dotColor: "bg-amber-500" 
  },
  not_available: { 
    label: "Not Available", 
    color: "bg-gray-100 text-gray-800 border-gray-200", 
    dotColor: "bg-gray-500" 
  }
};

const categoryLabels: Record<string, string> = {
  special_occasion: "Special Occasions",
  vedic_chanting: "Vedic Chanting", 
  annadana: "Annadana",
  daily_pooja: "Daily Pooja"
};

export default function OnlinePujaBookingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: allSevaTypes = [], isLoading } = useQuery<SevaType[]>({
    queryKey: ["/api/seva-types"],
  });

  const activeSevaTypes = allSevaTypes.filter(seva => seva.isActive);
  const categories = Array.from(new Set(activeSevaTypes.map(seva => seva.category)));

  const filteredSevaTypes = activeSevaTypes.filter(seva => {
    const matchesCategory = selectedCategory === null || seva.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      seva.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seva.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50/30">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-br from-orange-600 via-orange-700 to-amber-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-[url('/patterns/mandala.svg')] opacity-5"></div>
        <div className="relative container mx-auto px-6 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Divine Services</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Online Puja Booking
            </h1>
            <p className="text-lg text-orange-100">
              Book sacred pujas and rituals performed by our temple priests
            </p>
          </div>
        </div>
      </div>

      <div className="container py-12 max-w-7xl mx-auto px-4">
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search puja services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-orange-200 focus-visible:ring-orange-500"
              data-testid="input-search-puja"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={selectedCategory || ""}
              onChange={(e) => setSelectedCategory(e.target.value ? e.target.value : null)}
              className="px-4 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
              data-testid="select-category"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {categoryLabels[category] || category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Legend */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 px-6 py-4 rounded-xl border border-pink-100 mb-8">
          <div className="flex flex-wrap items-center gap-6">
            <span className="text-sm font-medium text-gray-700">Status:</span>
            {Object.entries(statusConfig).map(([status, config]) => (
              <div key={status} className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${config.dotColor}`}></div>
                <span className="text-sm text-gray-700">{config.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Cards */}
        {categories.length > 0 && !searchQuery && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-orange-900 mb-6 flex items-center gap-2">
              <Church className="h-6 w-6" />
              Puja Categories
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map(category => {
                const categorySevas = activeSevaTypes.filter(seva => seva.category === category);
                const isSelected = selectedCategory === category;
                
                return (
                  <Card 
                    key={category} 
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-2 ${
                      isSelected 
                        ? 'border-orange-500 bg-orange-50 shadow-lg scale-105' 
                        : 'border-orange-100 hover:border-orange-300'
                    }`}
                    onClick={() => setSelectedCategory(isSelected ? null : category)}
                    data-testid={`card-category-${category}`}
                  >
                    <CardHeader className="p-4 text-center">
                      <div className="mx-auto mb-3 h-12 w-12 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-md">
                        <Church className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-sm font-semibold text-orange-900">
                        {categoryLabels[category] || category}
                      </CardTitle>
                      <Badge variant="outline" className="mx-auto text-xs bg-orange-100 border-orange-200 text-orange-700">
                        {categorySevas.length} {categorySevas.length === 1 ? 'Seva' : 'Sevas'}
                      </Badge>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Puja Services Grid */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-orange-900">
              {selectedCategory 
                ? `${categoryLabels[selectedCategory] || selectedCategory}` 
                : 'All Puja Services'
              }
            </h3>
            <Badge variant="outline" className="bg-orange-100 border-orange-200 text-orange-700">
              {filteredSevaTypes.length} {filteredSevaTypes.length === 1 ? 'service' : 'services'}
            </Badge>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredSevaTypes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSevaTypes.map((seva) => {
                const statusInfo = statusConfig[seva.status as keyof typeof statusConfig];
                const isAvailable = seva.status === 'available' || seva.status === 'filling_fast';
                
                return (
                  <Card 
                    key={seva.id} 
                    className="group hover:shadow-2xl transition-all duration-300 border-2 border-orange-100 hover:border-orange-300 overflow-hidden"
                    data-testid={`card-puja-${seva.id}`}
                  >
                    <div className={`h-1.5 ${statusInfo.dotColor}`}></div>
                    
                    <CardHeader className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                          <Church className="h-7 w-7 text-orange-600" />
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge className={`text-xs ${statusInfo.color} flex items-center gap-1`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${statusInfo.dotColor}`}></div>
                            {statusInfo.label}
                          </Badge>
                          {seva.status === 'filling_fast' && (
                            <Badge variant="outline" className="text-xs bg-amber-50 border-amber-300 text-amber-700 flex items-center gap-1">
                              <TrendingUp className="h-3 w-3" />
                              Trending
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <CardTitle className="text-xl font-bold text-orange-900 mb-2 group-hover:text-orange-700 transition-colors">
                        {seva.name}
                      </CardTitle>
                      
                      {seva.category !== 'daily_pooja' && (
                        <div className="flex items-center gap-4 text-sm">
                          {seva.duration && (
                            <div className="flex items-center gap-1 text-gray-600">
                              <Clock className="h-4 w-4" />
                              <span>{seva.duration}</span>
                            </div>
                          )}
                          {seva.price && (
                            <div className="flex items-center gap-1 font-bold text-orange-600">
                              <IndianRupee className="h-4 w-4" />
                              <span>{seva.price}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </CardHeader>
                    
                    <CardContent className="px-6 pb-6 space-y-4">
                      {seva.category !== 'daily_pooja' && seva.description && (
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {seva.description}
                        </p>
                      )}
                      
                      {seva.category !== 'daily_pooja' && (
                        <div className="bg-orange-50 rounded-lg p-3 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Available Slots</span>
                            <span className="font-semibold text-orange-700">
                              {seva.availableSlots} / {seva.totalSlots}
                            </span>
                          </div>
                        </div>
                      )}
                      
                      {seva.requirements && (
                        <div className="flex items-start gap-2 text-xs text-gray-600">
                          <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <p className="line-clamp-2">{seva.requirements}</p>
                        </div>
                      )}
                      
                      <Link href={`/seva-booking/${seva.id}`} className="block">
                        <Button 
                          className={`w-full ${
                            isAvailable 
                              ? 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800' 
                              : 'bg-gray-400'
                          } shadow-md group-hover:shadow-lg transition-all`}
                          disabled={!isAvailable}
                          data-testid={`button-book-puja-${seva.id}`}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {seva.status === 'quota_full' ? 'Quota Full' : 
                           seva.status === 'not_available' ? 'Not Available' : 
                           seva.status === 'quota_not_released' ? 'Not Released' :
                           'Book Now'}
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-gradient-to-b from-orange-50 to-white rounded-xl border border-orange-100">
              <div className="relative mx-auto w-20 h-20 mb-6">
                <div className="absolute inset-0 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-2 bg-orange-100 rounded-full flex items-center justify-center">
                  <Church className="h-10 w-10 text-orange-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-orange-900 mb-2">No Puja Services Found</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-6">
                {selectedCategory 
                  ? `No services available in ${categoryLabels[selectedCategory] || selectedCategory} category.`
                  : searchQuery 
                    ? `No services match "${searchQuery}".`
                    : "No puja services are currently available."
                }
              </p>
              {(selectedCategory || searchQuery) && (
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedCategory(null);
                    setSearchQuery("");
                  }}
                  className="border-orange-300 text-orange-700 hover:bg-orange-50"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Empty State */}
        {categories.length === 0 && !isLoading && (
          <div className="text-center py-20 bg-gradient-to-b from-orange-50 to-white rounded-xl border border-orange-100">
            <div className="relative mx-auto w-24 h-24 mb-6">
              <div className="absolute inset-0 bg-orange-200 rounded-full opacity-20"></div>
              <div className="absolute inset-3 bg-orange-100 rounded-full flex items-center justify-center">
                <Church className="h-12 w-12 text-orange-500" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-orange-900 mb-3">Puja Services Coming Soon</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
              Our temple is setting up puja service categories. Please check back soon.
            </p>
            <Link href="/contact">
              <Button className="bg-orange-600 hover:bg-orange-700">
                Contact Temple
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
