import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { type SevaGroup, type SevaItem } from "@shared/schema";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Church, 
  Clock, 
  Star, 
  Search, 
  Filter,
  Calendar,
  Users,
  Heart
} from "lucide-react";

export default function OnlinePujaBookingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  // Fetch seva groups (categories)
  const { data: sevaGroups = [], isLoading: isLoadingGroups } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  // Fetch seva items
  const { data: allSevaItems = [], isLoading: isLoadingItems } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });

  // Filter enabled seva groups only
  const enabledGroups = sevaGroups.filter(group => group.isEnabled);

  // Get seva items for the enabled groups
  const enabledGroupIds = new Set(enabledGroups.map(group => group.id));
  const availableSevaItems = allSevaItems.filter(item => enabledGroupIds.has(item.groupId));

  // Filter seva items based on selected category and search query
  const filteredSevaItems = availableSevaItems.filter(item => {
    const matchesCategory = selectedCategory === null || item.groupId === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.instructions?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Get group name for a seva item
  const getGroupName = (groupId: number) => {
    const group = sevaGroups.find(g => g.id === groupId);
    return group?.name || "Unknown Category";
  };

  const isLoading = isLoadingGroups || isLoadingItems;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
      <div className="relative bg-gradient-to-b from-orange-600 to-orange-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Online Puja Booking
            </h1>
            <p className="text-lg md:text-xl text-orange-100 max-w-2xl mx-auto">
              Book sacred pujas and rituals to be performed by our temple priests on your behalf
            </p>
          </div>
        </div>
      </div>

      <div className="container py-8 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-800 mb-4">
            Sacred Puja Services
          </h2>
          <p className="text-orange-700 max-w-2xl mx-auto">
            Choose from our comprehensive selection of puja services organized by categories. 
            Each puja is performed with devotion and care by our experienced priests.
          </p>
          <div className="flex items-center justify-center mt-4">
            <div className="h-0.5 w-16 bg-orange-300"></div>
            <div className="mx-2">
              <Church className="h-6 w-6 text-orange-500" />
            </div>
            <div className="h-0.5 w-16 bg-orange-300"></div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search for puja services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-orange-200 focus:border-orange-400"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={selectedCategory || ""}
                onChange={(e) => setSelectedCategory(e.target.value ? Number(e.target.value) : null)}
                className="px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="">All Categories</option>
                {enabledGroups.map(group => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Categories Overview */}
        {enabledGroups.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-orange-800 mb-4">Puja Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {enabledGroups.map(group => {
                const groupItems = availableSevaItems.filter(item => item.groupId === group.id);
                const isSelected = selectedCategory === group.id;
                
                return (
                  <Card 
                    key={group.id} 
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      isSelected ? 'ring-2 ring-orange-500 bg-orange-50' : 'hover:border-orange-200'
                    }`}
                    onClick={() => setSelectedCategory(isSelected ? null : group.id)}
                  >
                    <CardHeader className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center">
                          <Star className="h-5 w-5 text-orange-600" />
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {groupItems.length} {groupItems.length === 1 ? 'Puja' : 'Pujas'}
                        </Badge>
                      </div>
                      <CardTitle className="text-sm font-medium text-orange-800 leading-tight">
                        {group.name}
                      </CardTitle>
                      {group.description && (
                        <CardDescription className="text-xs line-clamp-2">
                          {group.description}
                        </CardDescription>
                      )}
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
            <h3 className="text-xl font-semibold text-orange-800">
              {selectedCategory 
                ? `${getGroupName(selectedCategory)} - Puja Services` 
                : 'All Puja Services'
              }
            </h3>
            <div className="text-sm text-gray-600">
              {filteredSevaItems.length} {filteredSevaItems.length === 1 ? 'service' : 'services'} available
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredSevaItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSevaItems.map((item) => (
                <Card key={item.id} className="h-full hover:shadow-lg transition-all duration-300 hover:border-orange-200 group">
                  <CardHeader className="p-6 pb-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                        <Church className="h-6 w-6 text-orange-600" />
                      </div>
                      <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                        {getGroupName(item.groupId)}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-semibold text-orange-800 group-hover:text-orange-700 transition-colors">
                      {item.name}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{item.sevaTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        <span className="font-semibold text-orange-600">₹{item.amount}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                        <span className="bg-gray-100 px-2 py-1 rounded">{item.sevaType}</span>
                      </div>
                    </div>
                    {item.instructions && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-800 mb-1">Special Instructions:</h4>
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {item.instructions}
                        </p>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Link href={`/seva-booking/${item.id}`} className="flex-1">
                        <Button className="w-full bg-orange-600 hover:bg-orange-700 transition-colors">
                          <Calendar className="mr-2 h-4 w-4" />
                          Book Now
                        </Button>
                      </Link>
                      <Button variant="outline" size="icon" className="border-orange-200 hover:bg-orange-50">
                        <Users className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="relative mx-auto w-20 h-20 mb-6">
                <div className="absolute inset-0 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-2 bg-orange-100 rounded-full flex items-center justify-center">
                  <Church className="h-8 w-8 text-orange-500" />
                </div>
              </div>
              <h3 className="text-lg font-medium text-orange-800 mb-2">No Puja Services Found</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-6">
                {selectedCategory 
                  ? `No puja services are currently available in the ${getGroupName(selectedCategory)} category.`
                  : searchQuery 
                    ? `No puja services match your search "${searchQuery}".`
                    : "No puja services are currently available. Please check back later."
                }
              </p>
              {(selectedCategory || searchQuery) && (
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedCategory(null);
                    setSearchQuery("");
                  }}
                  className="border-orange-200 text-orange-600 hover:bg-orange-50"
                >
                  View All Services
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Call to Action */}
        {enabledGroups.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <div className="relative mx-auto w-20 h-20 mb-6">
              <div className="absolute inset-0 bg-orange-200 rounded-full opacity-20"></div>
              <div className="absolute inset-2 bg-orange-100 rounded-full flex items-center justify-center">
                <Church className="h-8 w-8 text-orange-500" />
              </div>
            </div>
            <h3 className="text-lg font-medium text-orange-800 mb-2">Puja Services Coming Soon</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              Our temple administrators are setting up puja service categories. Please check back later for available services.
            </p>
            <Link href="/contact">
              <Button variant="outline" className="border-orange-200 text-orange-600 hover:bg-orange-50">
                Contact Temple
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}