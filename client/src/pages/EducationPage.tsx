import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Program, HeroImage } from "@shared/schema";

export default function EducationPage() {
  const { data: programs = [], isLoading } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });
  
  // Fetch hero images for the education page
  const { data: heroImages = [], isLoading: isLoadingHeroImages } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images", "education"],
    queryFn: async () => {
      const res = await fetch("/api/hero-images?page=education");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      return res.json();
    },
  });

  return (
    <div className="container py-16 space-y-12">
      {/* Hero Image Section */}
      <section className="relative overflow-hidden rounded-lg mb-8">
        {isLoadingHeroImages ? (
          <div className="animate-pulse relative rounded-xl overflow-hidden shadow-lg bg-gray-300 h-[400px]"></div>
        ) : heroImages.length > 0 ? (
          <div className="relative">
            <img 
              src={heroImages[0].imageUrl.startsWith('/') ? heroImages[0].imageUrl : `/${heroImages[0].imageUrl}`} 
              alt={heroImages[0].altText || heroImages[0].title} 
              className="w-full h-[400px] object-cover rounded-lg"
              onError={(e) => {
                console.error("Failed to load image:", heroImages[0].imageUrl);
                // Fallback in case the image fails to load
                (e.target as HTMLImageElement).src = "/attached_assets/FB_IMG_1621519563855.jpg";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-6 text-white">
                <h2 className="text-3xl font-bold">{heroImages[0].title}</h2>
                {heroImages[0].description && (
                  <p className="text-white/80 mt-2">{heroImages[0].description}</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          // Fallback if no hero images are found
          <div className="relative">
            <img 
              src="/attached_assets/FB_IMG_1621519563855.jpg"
              alt="Temple Teaching Session" 
              className="w-full h-[400px] object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-6 text-white">
                <h2 className="text-3xl font-bold">Temple Teaching</h2>
                <p className="text-white/80 mt-2">Traditional wisdom passed through generations</p>
              </div>
            </div>
          </div>
        )}
      </section>
      
      <section className="space-y-4">
        <h1 className="text-4xl font-bold">Education</h1>
        <p className="text-xl text-muted-foreground">
          Discover our comprehensive educational programs rooted in ancient wisdom
        </p>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Our Programs</h2>
        {isLoading ? (
          <div>Loading programs...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program: Program) => (
              <Card key={program.id}>
                <CardHeader>
                  <CardTitle>{program.name}</CardTitle>
                  <CardDescription>
                    Duration: {program.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{program.description}</p>
                  <Separator className="my-4" />
                  <div>
                    <h4 className="font-medium mb-2">Eligibility</h4>
                    <p className="text-sm text-muted-foreground">
                      {program.eligibility}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Faculty</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Dr. Sharma</CardTitle>
              <CardDescription>Vedic Studies</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                20+ years of experience in teaching Vedic texts
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Prof. Rao</CardTitle>
              <CardDescription>Sanskrit Language</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Expert in Sanskrit grammar and literature
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Dr. Kumar</CardTitle>
              <CardDescription>Philosophy</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Specializes in Indian philosophy and ethics
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
