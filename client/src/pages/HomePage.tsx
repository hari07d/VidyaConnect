import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CalendarDays,
  BookOpen,
  Users,
  Bell,
  Clock,
  MapPin,
  Phone,
  Mail,
  FileText,
  Info,
  Heart,
  Calendar,
  DollarSign,
  Download,
  ExternalLink
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Schedule, Program, Activity } from "@shared/schema";

export default function HomePage() {
  const { data: schedules = [] } = useQuery<Schedule[]>({
    queryKey: ["/api/schedules"],
  });

  const { data: programs = [] } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const { data: activities = [] } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const quickLinks = [
    { icon: FileText, label: "Online Services", href: "/services" },
    { icon: Info, label: "Temple Information", href: "/temple" },
    { icon: Heart, label: "Donations", href: "/donations" },
    { icon: Calendar, label: "Book Events", href: "/events" },
    { icon: DollarSign, label: "Payment History", href: "/payments" },
    { icon: Download, label: "Downloads", href: "/downloads" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Banner Section */}
      <section className="relative py-8 px-4 bg-gradient-to-r from-primary/20 via-primary/10 to-background">
        <div className="container max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex-shrink-0 w-64">
              <img 
                src="/images/deity.jpg" 
                alt="Sri Krishna Deity"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="flex-grow text-center space-y-4 px-8">
              <h1 className="text-3xl sm:text-4xl font-bold">
                Sri Pejawara Adhokshaja Matha
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                A center of excellence in Vedic education, spiritual guidance, and Sanskrit studies
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Grid */}
      <section className="py-8 px-4">
        <div className="container max-w-[1400px] mx-auto">
          <h2 className="text-2xl font-bold mb-6">Quick Links</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.href} href={link.href}>
                  <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <Icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                      <p className="text-sm font-medium">{link.label}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Dashboard */}
      <section className="py-8 px-4 bg-muted/50">
        <div className="container max-w-[1400px] mx-auto">
          <h2 className="text-2xl font-bold mb-6">Temple Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <Users className="h-10 w-10 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Daily Visitors</p>
                    <p className="text-2xl font-bold">500+</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <BookOpen className="h-10 w-10 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Active Programs</p>
                    <p className="text-2xl font-bold">{programs.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <CalendarDays className="h-10 w-10 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Daily Events</p>
                    <p className="text-2xl font-bold">{schedules.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <Heart className="h-10 w-10 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Donations</p>
                    <p className="text-2xl font-bold">₹50K+</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Temple Schedule Table */}
      <section className="py-8 px-4">
        <div className="container max-w-[1400px] mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Today's Temple Schedule</h2>
            <Button variant="outline" asChild>
              <Link href="/temple">
                View All
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead className="hidden md:table-cell">Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schedules.map((schedule) => (
                    <TableRow key={schedule.id}>
                      <TableCell className="font-medium">{schedule.time}</TableCell>
                      <TableCell>{schedule.title}</TableCell>
                      <TableCell className="hidden md:table-cell">{schedule.description}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Important Information & Contact */}
      <section className="py-8 px-4 bg-muted/50">
        <div className="container max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Important Information</h2>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <MapPin className="h-6 w-6 text-primary" />
                      <div>
                        <h3 className="font-medium">Location</h3>
                        <p className="text-sm text-muted-foreground">123 Temple Street, City, State</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Clock className="h-6 w-6 text-primary" />
                      <div>
                        <h3 className="font-medium">Temple Timings</h3>
                        <p className="text-sm text-muted-foreground">6:00 AM - 8:00 PM Daily</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Bell className="h-6 w-6 text-primary" />
                      <div>
                        <h3 className="font-medium">Latest Updates</h3>
                        <p className="text-sm text-muted-foreground">Check our calendar for upcoming festivals</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center space-x-4">
                    <Phone className="h-6 w-6 text-primary" />
                    <div>
                      <h3 className="font-medium">Phone</h3>
                      <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Mail className="h-6 w-6 text-primary" />
                    <div>
                      <h3 className="font-medium">Email</h3>
                      <p className="text-sm text-muted-foreground">info@poornaprajna.org</p>
                    </div>
                  </div>
                  <Button className="w-full" asChild>
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}