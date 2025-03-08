import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 lg:py-20 px-4 bg-gradient-to-b from-primary/10 to-background">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
              Welcome to Poornaprajna Vidyapeetha
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              A center of excellence in Vedic education, spiritual guidance, and
              community service
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/education">
                <Button size="lg" className="w-full sm:w-auto min-w-[200px]">
                  Explore Programs
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto min-w-[200px]"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 lg:py-20">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="space-y-1">
                <CardTitle className="text-xl md:text-2xl group-hover:text-primary transition-colors">
                  Temple
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Experience divine peace and spiritual growth through daily rituals
                  and festivals
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="space-y-1">
                <CardTitle className="text-xl md:text-2xl group-hover:text-primary transition-colors">
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Comprehensive Vedic education programs and Sanskrit language courses
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 sm:col-span-2 lg:col-span-1">
              <CardHeader className="space-y-1">
                <CardTitle className="text-xl md:text-2xl group-hover:text-primary transition-colors">
                  Social Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Engaging community programs and service activities for social welfare
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}