import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FormattedImage } from "@/components/ui/formatted-image";
import HeroSection from "@/components/HeroSection";
import type { Program, HeroImage } from "@shared/schema";

export default function EducationPage() {
  const { data: programs = [], isLoading } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });
  
  // Fetch hero images for the education page
  const { data: heroImages = [], isLoading: isLoadingHeroImages } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images", "education"],
    queryFn: async () => {
      console.log("Fetching hero images for education page");
      const res = await fetch("/api/hero-images?page=education");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      const data = await res.json();
      console.log("Hero images fetched for education page:", data);
      
      // Only return valid, active images for this specific page
      return data.filter((img: HeroImage) => 
        img && 
        typeof img.imageUrl === 'string' && 
        img.imageUrl.trim() !== '' && 
        img.isActive === true && 
        img.page === 'education'
      );
    },
  });

  return (
    <div className="container py-16 space-y-12">
      {/* Hero Image Section */}
      <section className="relative overflow-hidden rounded-lg mb-8">
        {isLoadingHeroImages ? (
          <div className="animate-pulse relative rounded-xl overflow-hidden shadow-lg bg-gray-300 h-[400px]"></div>
        ) : heroImages.length > 0 ? (
          <HeroSection
            title="Education Programs"
            subtitle="Traditional wisdom passed through generations"
            images={heroImages}
            height="sm"
            showButton={false}
          />
        ) : (
          <HeroSection
            title="Education Programs"
            subtitle="Traditional wisdom passed through generations"
            imageUrl="/attached_assets/FB_IMG_1621519563855.jpg"
            height="sm"
            showButton={false}
          />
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
