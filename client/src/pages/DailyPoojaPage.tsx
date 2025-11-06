import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { type SevaType, type SevaItem } from "@shared/schema";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Church, 
  Clock, 
  Search, 
  IndianRupee,
  Sparkles,
  Calendar,
  Info
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { FormattedImage } from "@/components/ui/formatted-image";

export default function DailyPoojaPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: allSevaTypes = [], isLoading: isLoadingTypes } = useQuery<SevaType[]>({
    queryKey: ["/api/seva-types"],
  });

  const { data: allSevaItems = [], isLoading: isLoadingItems } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });

  const dailyPoojaSevaTypes = allSevaTypes.filter(
    (sevaType) => sevaType.category === "daily_pooja" && sevaType.isActive
  );

  const filteredSevaTypes = dailyPoojaSevaTypes.filter(seva => {
    const matchesSearch = searchQuery === "" || 
      seva.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seva.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getSevaItemsForGroup = (groupId: number) => {
    return allSevaItems.filter(item => item.groupId === groupId);
  };

  const isLoading = isLoadingTypes || isLoadingItems;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50/30">
      <HeroSection
        title="Daily Pooja Sevas"
        subtitle="Participate in our daily temple rituals and divine ceremonies"
        imageUrl="/images/daily-pooja-bg.jpg"
        height="sm"
      />

      <div className="container py-12 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-800">Sacred Daily Rituals</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-3">
            Choose Your Daily Pooja Seva
          </h2>
          <p className="text-orange-700 max-w-2xl mx-auto">
            Connect with the divine through our daily temple ceremonies and offerings
          </p>
        </div>

        <div className="relative flex-1 max-w-md mx-auto mb-10">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search daily pooja sevas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-orange-200 focus-visible:ring-orange-500"
            data-testid="input-search-daily-pooja"
          />
        </div>

        {isLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
            <p className="text-orange-700 mt-4">Loading daily pooja sevas...</p>
          </div>
        ) : filteredSevaTypes.length > 0 ? (
          <div className="space-y-6">
            <Accordion type="multiple" className="space-y-4">
              {filteredSevaTypes.map((sevaGroup) => {
                const sevaItems = getSevaItemsForGroup(sevaGroup.id);
                
                return (
                  <AccordionItem 
                    key={sevaGroup.id} 
                    value={`seva-group-${sevaGroup.id}`}
                    className="border-2 border-orange-200 rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all"
                    data-testid={`accordion-seva-group-${sevaGroup.id}`}
                  >
                    <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-orange-50 transition-colors">
                      <div className="flex items-start gap-4 text-left w-full">
                        {sevaGroup.imageUrl && (
                          <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 border-orange-200 shadow-sm">
                            <FormattedImage
                              src={sevaGroup.imageUrl}
                              alt={sevaGroup.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <Church className="h-5 w-5 text-orange-600 flex-shrink-0" />
                            <h3 className="text-xl font-bold text-orange-900 truncate">
                              {sevaGroup.name}
                            </h3>
                          </div>
                          {sevaGroup.description && (
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {sevaGroup.description}
                            </p>
                          )}
                          <div className="flex items-center gap-4 mt-2">
                            <Badge 
                              variant="outline" 
                              className="bg-orange-100 border-orange-200 text-orange-700"
                            >
                              {sevaItems.length} {sevaItems.length === 1 ? 'Item' : 'Items'}
                            </Badge>
                            {sevaGroup.status && (
                              <Badge 
                                variant="outline"
                                className={`${
                                  sevaGroup.status === 'available' 
                                    ? 'bg-emerald-100 border-emerald-200 text-emerald-700'
                                    : 'bg-gray-100 border-gray-200 text-gray-700'
                                }`}
                              >
                                {sevaGroup.status}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6 pt-2">
                      {sevaGroup.requirements && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                          <div className="flex items-start gap-2">
                            <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-semibold text-blue-900 mb-1">Requirements</p>
                              <p className="text-sm text-blue-700">{sevaGroup.requirements}</p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {sevaGroup.benefits && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                          <div className="flex items-start gap-2">
                            <Sparkles className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-semibold text-green-900 mb-1">Benefits</p>
                              <p className="text-sm text-green-700">{sevaGroup.benefits}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {sevaItems.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {sevaItems.map((item) => (
                            <Card 
                              key={item.id} 
                              className="group hover:shadow-lg transition-all duration-300 border-2 border-orange-100 hover:border-orange-300"
                              data-testid={`card-seva-item-${item.id}`}
                            >
                              <CardHeader className="pb-3">
                                <CardTitle className="text-base text-orange-900 group-hover:text-orange-700 transition-colors">
                                  {item.name}
                                </CardTitle>
                                <Badge variant="outline" className="bg-amber-50 border-amber-200 text-amber-700 text-xs w-fit">
                                  {item.sevaType}
                                </Badge>
                              </CardHeader>
                              <CardContent className="space-y-3">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Clock className="h-4 w-4" />
                                  <span>{item.sevaTime}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <IndianRupee className="h-5 w-5 text-orange-600" />
                                  <span className="text-2xl font-bold text-orange-700">
                                    {item.amount}
                                  </span>
                                </div>
                                {item.instructions && (
                                  <p className="text-xs text-gray-600 line-clamp-2">
                                    {item.instructions}
                                  </p>
                                )}
                                <Link href={`/seva-booking?item=${item.id}`}>
                                  <Button 
                                    className="w-full bg-orange-600 hover:bg-orange-700 text-white shadow-md group-hover:shadow-lg transition-all"
                                    data-testid={`button-book-${item.id}`}
                                  >
                                    <Calendar className="mr-2 h-4 w-4" />
                                    Book Now
                                  </Button>
                                </Link>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                          <Church className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                          <p className="text-gray-600">No seva items available in this group yet</p>
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        ) : (
          <div className="text-center py-20 bg-gradient-to-b from-orange-50 to-white rounded-xl border border-orange-100">
            <div className="relative mx-auto w-20 h-20 mb-6">
              <div className="absolute inset-0 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute inset-2 bg-orange-100 rounded-full flex items-center justify-center">
                <Church className="h-10 w-10 text-orange-500" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-orange-900 mb-2">No Daily Pooja Sevas Found</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              {searchQuery 
                ? `No daily pooja sevas match "${searchQuery}".`
                : "No daily pooja sevas are currently available."
              }
            </p>
            {searchQuery && (
              <Button 
                variant="outline" 
                onClick={() => setSearchQuery("")}
                className="border-orange-300 text-orange-700 hover:bg-orange-50"
              >
                Clear Search
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
