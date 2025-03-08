import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 lg:py-24 xl:py-32 px-4 bg-gradient-to-b from-primary/10 to-background">
        <div className="container max-w-[1400px] mx-auto">
          <div className="text-center space-y-6 lg:space-y-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold max-w-[900px] mx-auto leading-tight">
              Welcome to Poornaprajna Vidyapeetha
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto">
              A center of excellence in Vedic education, spiritual guidance, and
              community service
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 lg:pt-8">
              <Link href="/education">
                <Button size="lg" className="w-full sm:w-auto min-w-[200px] text-lg">
                  Explore Programs
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto min-w-[200px] text-lg"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 xl:py-32">
        <div className="container max-w-[1400px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 xl:gap-12">
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="space-y-1 p-6 lg:p-8">
                <CardTitle className="text-xl md:text-2xl lg:text-3xl group-hover:text-primary transition-colors">
                  Temple
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 lg:p-8 pt-0">
                <p className="text-muted-foreground text-base lg:text-lg">
                  Experience divine peace and spiritual growth through daily rituals
                  and festivals
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="space-y-1 p-6 lg:p-8">
                <CardTitle className="text-xl md:text-2xl lg:text-3xl group-hover:text-primary transition-colors">
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 lg:p-8 pt-0">
                <p className="text-muted-foreground text-base lg:text-lg">
                  Comprehensive Vedic education programs and Sanskrit language courses
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 sm:col-span-2 lg:col-span-1">
              <CardHeader className="space-y-1 p-6 lg:p-8">
                <CardTitle className="text-xl md:text-2xl lg:text-3xl group-hover:text-primary transition-colors">
                  Social Activities
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 lg:p-8 pt-0">
                <p className="text-muted-foreground text-base lg:text-lg">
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