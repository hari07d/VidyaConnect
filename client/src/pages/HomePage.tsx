import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-8 md:space-y-16 pb-8 md:pb-16">
      {/* Hero Section */}
      <section className="pt-12 md:pt-24 pb-8 md:pb-16 px-4 bg-gradient-to-b from-primary/10 to-background">
        <div className="container text-center space-y-6 md:space-y-8">
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-foreground leading-tight">
            Welcome to Poornaprajna Vidyapeetha
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            A center of excellence in Vedic education, spiritual guidance, and
            community service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/education">
              <Button size="lg" className="w-full sm:w-auto">
                Explore Programs
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <Card className="transform transition-all hover:scale-105">
            <CardHeader>
              <CardTitle>Temple</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Experience divine peace and spiritual growth through daily rituals
                and festivals
              </p>
            </CardContent>
          </Card>
          <Card className="transform transition-all hover:scale-105">
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Comprehensive Vedic education programs and Sanskrit language courses
              </p>
            </CardContent>
          </Card>
          <Card className="transform transition-all hover:scale-105 sm:col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle>Social Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Engaging community programs and service activities for social welfare
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}