import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Calendar, Clock, IndianRupee, Sun, Gift, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface SevaItem {
  id: number;
  name: string;
  amount: string;
  sevaTime: string;
  sevaType: string;
  groupId?: number;
  sevaTypeId?: number;
}

interface SevaGroup {
  id: number;
  name: string;
  description: string;
  images?: string[];
  isEnabled: boolean;
}

export default function SevaGroupPage() {
  const params = useParams();
  const groupId = params.id ? parseInt(params.id) : 0;

  const { data: groups = [] } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  const group = groups.find(g => g.id === groupId);
  const groupLoading = false;

  const { data: sevaItems = [], isLoading: itemsLoading } = useQuery<SevaItem[]>({
    queryKey: [`/api/seva-items/group/${groupId}`],
    enabled: groupId > 0,
  });

  if (groupLoading || itemsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <Skeleton className="h-12 w-64 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-64" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Group Not Found</h1>
          <Link href="/online-services">
            <Button className="bg-orange-600 hover:bg-orange-700">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Services
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link href="/online-services">
            <Button variant="ghost" className="gap-2 mb-4 text-orange-700 hover:text-orange-800 hover:bg-orange-50" data-testid="button-back-to-services">
              <ArrowLeft className="h-4 w-4" />
              Back to Services
            </Button>
          </Link>

          <div className="bg-white rounded-lg shadow-lg p-8 border border-orange-100">
            <div className="flex items-start gap-6">
              <div className="h-20 w-20 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center flex-shrink-0">
                <Sun className="h-10 w-10 text-orange-700" />
              </div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-orange-800 mb-2" data-testid="text-group-name">{group.name}</h1>
                <p className="text-lg text-muted-foreground mb-4">{group.description}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Gift className="h-4 w-4" />
                    <span>{sevaItems.length} {sevaItems.length === 1 ? 'seva' : 'sevas'} available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {sevaItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-lg p-8 shadow-sm border border-orange-100 max-w-md mx-auto">
              <Sun className="h-16 w-16 text-orange-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Sevas Available</h3>
              <p className="text-muted-foreground">
                There are no seva items in this group at the moment.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sevaItems.map((item) => {
              const price = parseFloat(item.amount);
              const isPopular = price > 2000;
              const isNew = item.id && item.id > 40;

              return (
                <Card 
                  key={item.id} 
                  className="hover:shadow-xl transition-all duration-300 hover:border-orange-300 hover:scale-[1.02] bg-white flex flex-col overflow-hidden group"
                  data-testid={`card-seva-${item.id}`}
                >
                  <div className="relative h-32 bg-gradient-to-br from-orange-100 via-amber-100 to-orange-200 flex items-center justify-center overflow-hidden">
                    <Sun className="h-16 w-16 text-orange-600 opacity-80 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute top-3 right-3 flex flex-col gap-1">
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
                  
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <CardTitle className="text-xl font-semibold text-orange-800 mb-2 line-clamp-2 min-h-[3.5rem]">
                      {item.name}
                    </CardTitle>
                    
                    <div className="space-y-2 mb-4 flex-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 text-orange-600" />
                        <span>{item.sevaTime}</span>
                      </div>
                      <Badge variant="outline" className="bg-orange-50 border-orange-200 text-orange-700">
                        {item.sevaType}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-orange-100">
                      <div className="flex items-center gap-1 text-2xl font-bold text-orange-700">
                        <IndianRupee className="h-5 w-5" />
                        {item.amount}
                      </div>
                      <Link href={`/daily-pooja-booking?sevaId=${item.id}&groupId=${item.groupId || groupId}&sevaName=${encodeURIComponent(item.name)}&amount=${item.amount}&sevaTime=${encodeURIComponent(item.sevaTime)}`}>
                        <Button 
                          size="sm" 
                          className="bg-orange-600 hover:bg-orange-700 font-medium"
                          data-testid={`button-book-seva-${item.id}`}
                        >
                          Book Now
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
