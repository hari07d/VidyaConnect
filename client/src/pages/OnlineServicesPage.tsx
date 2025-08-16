import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Flower2
} from "lucide-react";
import type { SevaItem, HeroImage } from "@shared/schema";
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

export default function OnlineServicesPage() {
  // Fetch seva groups
  const { data: sevaGroups = [] } = useQuery<any[]>({
    queryKey: ["/api/seva-groups"],
  });

  // Get enabled seva groups only
  const enabledSevaGroups = sevaGroups.filter(group => group.isEnabled);
  
  // Get set of enabled group IDs for efficient lookup
  const enabledGroupIds = new Set(enabledSevaGroups.map(group => group.id));
  
  // Fetch available seva items
  const { data: allSevaItems = [], isLoading } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });
  
  // Fetch hero images for the services page
  const { data: heroImages = [], isLoading: isLoadingHeroImages } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images", "services"],
    queryFn: async () => {
      console.log("Fetching hero images for services page");
      // First try services page, then fallback to seva (for compatibility)
      const res = await fetch("/api/hero-images?page=services");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      const data = await res.json();
      console.log("Hero images fetched for services page:", data);
      
      // If no services images found, try seva as fallback
      if (data.length === 0) {
        console.log("No services images found, trying seva images as fallback");
        const sevaRes = await fetch("/api/hero-images?page=seva");
        if (sevaRes.ok) {
          const sevaData = await sevaRes.json();
          console.log("Seva images fetched as fallback:", sevaData);
          return sevaData;
        }
      }
      
      return data;
    },
  });
  
  // Filter to only show items from enabled groups
  const sevaItems = allSevaItems.filter(item => enabledGroupIds.has(item.groupId));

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

      <div className="container py-8 max-w-7xl mx-auto">
        <Tabs defaultValue="all" className="space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-orange-800">Temple Services</h2>
            <TabsList>
              <TabsTrigger value="all">All Services</TabsTrigger>
              <TabsTrigger value="devotional">Devotional</TabsTrigger>
              <TabsTrigger value="educational">Educational</TabsTrigger>
              <TabsTrigger value="administrative">Administrative</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="space-y-8">
            {/* Seva Categories Section */}
            <section>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-orange-800">Quick Links</h3>
                <Link href="/seva-booking">
                  <Button variant="link" className="text-orange-600 hover:text-orange-700">
                    View All Sevas
                  </Button>
                </Link>
              </div>
              
              {/* Quick Links Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
                <ServiceCard
                  title="Online Seva"
                  description="Book and participate in various temple sevas online"
                  icon={Flower}
                  href="/seva-booking"
                />

                <ServiceCard
                  title="Daily Pooja Seva"
                  description="Participate in daily temple rituals like Mangala Aarti, Madhyana Aarti, and Sandhya Aarti"
                  icon={Sun}
                  href="/seva-booking?category=daily-puja"
                />

                <ServiceCard
                  title="Special Occasion Sevas"
                  description="Book sevas for festivals like Janmashtami, Ekadashi, and Guru Purnima celebrations"
                  icon={Crown}
                  href="/seva-booking?category=festival"
                  isPremium={true}
                />

                <ServiceCard
                  title="Donations"
                  description="Make secure online donations to support temple activities and development"
                  icon={Gift}
                  href="/donations"
                />

                <ServiceCard
                  title="e-Hundi"
                  description="Digital temple donation box for easy and secure contributions"
                  icon={Heart}
                  href="/donations?type=hundi"
                />

                <ServiceCard
                  title="Vedic Chanting Sevas"
                  description="Sponsor sacred mantras, slokas, and Vedic hymn recitations by temple priests"
                  icon={BookOpen}
                  href="/seva-booking?category=chanting"
                />

                <ServiceCard
                  title="Food Offering Sevas"
                  description="Offer Naivedya, Prasadam, and Anna Daana to the deity and devotees"
                  icon={Wheat}
                  href="/seva-booking?category=naivedya"
                />

                <ServiceCard
                  title="Temple Information"
                  description="Learn about temple history, traditions, and spiritual significance"
                  icon={Building}
                  href="/temple"
                />

                <ServiceCard
                  title="Kalyana Vedika"
                  description="Book temple halls and spaces for special occasions and ceremonies"
                  icon={Church}
                  href="/online-puja"
                  isPremium
                />

                <ServiceCard
                  title="Downloads"
                  description="Access spiritual texts, prayer books, and temple resources"
                  icon={FileText}
                  href="/downloads"
                />
              </div>

              {/* Recent Available Sevas */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-6 border border-orange-200">
                <h4 className="text-lg font-semibold text-orange-800 mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Recent Available Sevas
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {isLoading ? (
                    <p className="col-span-3 text-center py-8 text-muted-foreground">Loading seva items...</p>
                  ) : sevaItems.length > 0 ? (
                    sevaItems.slice(0, 3).map((item) => (
                      <Card key={item.id} className="hover:shadow-md transition-all duration-300 hover:border-orange-200 bg-white">
                        <CardHeader className="p-4 pb-2">
                          <CardTitle className="text-lg font-medium text-orange-800">{item.name}</CardTitle>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{item.sevaTime}</span>
                          </div>
                        </CardHeader>
                        <CardContent className="p-4 pt-1">
                          <div className="flex justify-between items-center mb-2">
                            <Badge variant="outline" className="bg-orange-50 border-orange-200 text-orange-700">
                              {item.sevaType}
                            </Badge>
                            <span className="font-semibold">₹{item.amount}</span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {item.instructions || "No special instructions."}
                          </p>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                          <Link href={`/seva-booking/${item.id}`}>
                            <Button className="w-full bg-orange-600 hover:bg-orange-700">
                              Book Now
                            </Button>
                          </Link>
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-3 text-center py-8">
                      <div className="bg-white rounded-lg p-6 shadow-sm border border-orange-100">
                        <Church className="h-12 w-12 text-orange-300 mx-auto mb-3" />
                        <p className="text-muted-foreground mb-2">No seva items available at the moment.</p>
                        <p className="text-sm text-orange-600">Please check back later or contact the temple administration.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Temple Services */}
            <section>
              <h3 className="text-xl font-semibold text-orange-800 mb-4">Quick Links</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <ServiceCard
                  title="Online Seva"
                  description="Book and participate in various temple sevas online"
                  icon={Flower}
                  href="/seva-booking"
                />

                <ServiceCard
                  title="Daily Pooja Seva"
                  description="Participate in daily temple rituals like Mangala Aarti, Madhyana Aarti, and Sandhya Aarti"
                  icon={Sun}
                  href="/seva-booking?category=daily-puja"
                />

                <ServiceCard
                  title="Special Occasion Sevas"
                  description="Book sevas for festivals like Janmashtami, Ekadashi, and Guru Purnima celebrations"
                  icon={Crown}
                  href="/seva-booking?category=festival"
                  isPremium={true}
                />

                <ServiceCard
                  title="Donations"
                  description="Make secure online donations to support temple activities and development"
                  icon={Gift}
                  href="/donations"
                />

                <ServiceCard
                  title="e-Hundi"
                  description="Digital temple donation box for easy and secure contributions"
                  icon={Heart}
                  href="/donations?type=hundi"
                />

                <ServiceCard
                  title="Vedic Chanting Sevas"
                  description="Sponsor sacred mantras, slokas, and Vedic hymn recitations by temple priests"
                  icon={BookOpen}
                  href="/seva-booking?category=chanting"
                />

                <ServiceCard
                  title="Food Offering Sevas"
                  description="Offer Naivedya, Prasadam, and Anna Daana to the deity and devotees"
                  icon={Wheat}
                  href="/seva-booking?category=naivedya"
                />

                <ServiceCard
                  title="Temple Information"
                  description="Learn about temple history, traditions, and spiritual significance"
                  icon={Building}
                  href="/temple"
                />

                <ServiceCard
                  title="Kalyana Vedika"
                  description="Book temple halls and spaces for special occasions and ceremonies"
                  icon={Church}
                  href="/online-puja"
                  isPremium
                />

                <ServiceCard
                  title="Downloads"
                  description="Access spiritual texts, prayer books, and temple resources"
                  icon={FileText}
                  href="/downloads"
                />

              </div>
            </section>
          </TabsContent>

          <TabsContent value="devotional" className="space-y-8">
            <section>
              <h3 className="text-xl font-semibold text-orange-800 mb-6">Devotional Services & Sevas</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ServiceCard
                  title="Daily Puja Sevas"
                  description="Participate in daily temple rituals like Mangala Aarti, Madhyana Aarti, and Sandhya Aarti"
                  icon={Sun}
                  href="/seva-booking?category=daily-puja"
                  isPremium={false}
                />
                
                <ServiceCard
                  title="Vedic Chanting Sevas"
                  description="Sponsor sacred mantras, slokas, and Vedic hymn recitations by temple priests"
                  icon={BookOpen}
                  href="/seva-booking?category=chanting"
                  isPremium={false}
                />
                
                <ServiceCard
                  title="Special Occasion Sevas"
                  description="Book sevas for festivals like Janmashtami, Ekadashi, and Guru Purnima celebrations"
                  icon={Crown}
                  href="/seva-booking?category=festival"
                  isPremium={true}
                />
                
                <ServiceCard
                  title="Online Puja Booking"
                  description="Book special pujas and rituals to be performed by temple priests on your behalf"
                  icon={Church}
                  href="/online-puja"
                  isPremium
                />
                
                <ServiceCard
                  title="Temple Schedule"
                  description="View upcoming festivals, events, and daily rituals at the temple"
                  icon={CalendarDays}
                  href="/schedule"
                />
              </div>
            </section>
          </TabsContent>

          <TabsContent value="educational" className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <ServiceCard
                title="Digital Library"
                description="Access sacred texts, religious literature, and recorded discourses"
                icon={FileText}
                href="/library"
              />
            </div>
          </TabsContent>

          <TabsContent value="administrative" className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <ServiceCard
                title="Devotee Registration"
                description="Register as a devotee to receive updates and special invitations to temple events"
                icon={Users}
                href="/devotee/register"
              />
              <ServiceCard
                title="Online Donations"
                description="Support temple activities and renovations through secure online donations"
                icon={Heart}
                href="/donations"
              />
              <ServiceCard
                title="Hall Booking"
                description="Reserve temple halls for ceremonies, celebrations, and community events"
                icon={Building}
                href="/hall-booking"
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}