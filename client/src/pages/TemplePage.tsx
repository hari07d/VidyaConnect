import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import HeroSection from "@/components/HeroSection";
import type { HeroImage } from "@shared/schema";

export default function TemplePage() {
  // Fetch schedules
  const { data: schedules = [], isLoading } = useQuery({
    queryKey: ["/api/schedules"],
  });
  
  // Fetch hero images for the temple page
  const { data: heroImages = [], isLoading: isLoadingHeroImages } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images", "temple"],
    queryFn: async () => {
      console.log("Fetching hero images for temple page");
      const res = await fetch("/api/hero-images?page=temple");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      const data = await res.json();
      console.log("Hero images fetched for temple page:", data);
      
      // Only return valid, active images for this specific page
      return data.filter((img: HeroImage) => 
        img && 
        typeof img.imageUrl === 'string' && 
        img.imageUrl.trim() !== '' && 
        img.isActive === true && 
        img.page === 'temple'
      );
    },
  });

  return (
    <div className="min-h-screen">
      {/* Hero Image Section */}
      {isLoadingHeroImages ? (
        <div className="animate-pulse h-[30vh] bg-gray-300"></div>
      ) : heroImages.length > 0 ? (
        <HeroSection
          title="Temple Information"
          subtitle="Discover the spiritual heart of our community"
          images={heroImages}
          height="sm"
          showButton={false}
        />
      ) : (
        <HeroSection
          title="Temple Information"
          subtitle="Discover the spiritual heart of our community"
          imageUrl="/attached_assets/FB_IMG_1621519563855.jpg"
          height="sm"
          showButton={false}
        />
      )}
    
      <div className="container py-16 space-y-12">
        <section className="space-y-4">
          <h1 className="text-4xl font-bold">Temple</h1>
          <p className="text-xl text-muted-foreground">
            Experience the divine atmosphere and spiritual practices at our temple
          </p>
        </section>

        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Daily Schedule</h2>
          {isLoading ? (
            <div>Loading schedules...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {schedules.map((schedule: any) => (
                <Card key={schedule.id}>
                  <CardHeader>
                    <CardTitle className="flex justify-between">
                      <span>{schedule.title}</span>
                      <span className="text-primary">{schedule.time}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{schedule.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-8">
          <h2 className="text-2xl font-semibold">Important Dates</h2>
          <ScrollArea className="h-72 rounded-md border p-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-medium">Guru Purnima</h3>
                <p className="text-sm text-muted-foreground">
                  Annual celebration honoring spiritual teachers
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">Krishna Janmashtami</h3>
                <p className="text-sm text-muted-foreground">
                  Celebration of Lord Krishna's birth
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">Navaratri</h3>
                <p className="text-sm text-muted-foreground">
                  Nine nights of divine celebration
                </p>
              </div>
            </div>
          </ScrollArea>
        </section>
      </div>
    </div>
  );
}