import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-b from-primary/10 to-background">
        <div className="container text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            Welcome to Poornaprajna Vidyapeetha
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A center of excellence in Vedic education, spiritual guidance, and
            community service
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/education">
              <Button size="lg">Explore Programs</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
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
          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Comprehensive Vedic education programs and Sanskrit language courses
              </p>
            </CardContent>
          </Card>
          <Card>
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
