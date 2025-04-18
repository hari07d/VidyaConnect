import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormattedImage } from "@/components/ui/formatted-image";
import HeroSection from "@/components/HeroSection";
import TranslatedText from "@/components/TranslatedText";
import { useLanguage } from "@/hooks/use-language";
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
import type { Schedule, Program, Activity, HeroImage } from "@shared/schema";

// Helper function to get translated value with proper fallback
function getTranslatedValue(text: string, prefix: string, language: string): string {
  // For demo, we'll only translate a few common schedule items
  const translations: Record<string, Record<string, string>> = {
    "Morning Aarti": {
      hi: "प्रातः आरती",
      kn: "ಬೆಳಗಿನ ಆರತಿ",
      ta: "காலை ஆரத்தி",
      te: "ఉదయం ఆరతి",
      sa: "प्रातः आरातिः"
    },
    "Evening Aarti": {
      hi: "संध्या आरती",
      kn: "ಸಂಜೆ ಆರತಿ",
      ta: "மாலை ஆரத்தி",
      te: "సాయంత్రం ఆరతి",
      sa: "सायं आरातिः"
    },
    "Vedic Chanting": {
      hi: "वैदिक मंत्रोच्चार",
      kn: "ವೈದಿಕ ಮಂತ್ರಪಠನ",
      ta: "வேத ஓதுதல்",
      te: "వేద పఠనం",
      sa: "वैदिक मन्त्रोच्चारणम्"
    }
  };
  
  // Return translated text if available, otherwise return the original text
  if (language !== 'en' && translations[text] && translations[text][language]) {
    return translations[text][language];
  }
  return text;
}

export default function HomePage() {
  const { currentLanguage } = useLanguage();
  
  const { data: schedules = [] } = useQuery<Schedule[]>({
    queryKey: ["/api/schedules"],
  });

  const { data: programs = [] } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const { data: activities = [] } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });
  
  // Fetch hero images for the home page
  const { data: heroImages = [], isLoading: isLoadingHeroImages } = useQuery<HeroImage[]>({
    queryKey: ["/api/hero-images", "home"],
    queryFn: async () => {
      console.log("Fetching hero images for home page");
      const res = await fetch("/api/hero-images?page=home");
      if (!res.ok) throw new Error("Failed to fetch hero images");
      const data = await res.json();
      console.log("Hero images fetched:", data);
      return data;
    },
  });

  // Define the type for quick links with translation keys
  interface QuickLink {
    icon: React.ComponentType<any>;
    labelKey: string;
    defaultLabel: string;
    href: string;
  }
  
  const quickLinks: QuickLink[] = [
    { icon: FileText, labelKey: "onlineServices", defaultLabel: "Online Services", href: "/services" },
    { icon: Info, labelKey: "templeInformation", defaultLabel: "Temple Information", href: "/temple" },
    { icon: Heart, labelKey: "donations", defaultLabel: "Donations", href: "/donations" },
    { icon: Calendar, labelKey: "bookEvents", defaultLabel: "Book Events", href: "/events" },
    { icon: DollarSign, labelKey: "paymentHistory", defaultLabel: "Payment History", href: "/payments" },
    { icon: Download, labelKey: "downloads", defaultLabel: "Downloads", href: "/downloads" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FFF8E7]"> {/* Main background cream color */}
      {/* Banner Section */}
      <section className="relative py-8 px-4 bg-gradient-to-r from-[#FFF2D9] via-[#FFF5E1] to-[#FFF8E7]">
        <div className="container max-w-[1400px] mx-auto">
          <div className="text-center space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-orange-800">
              <TranslatedText textKey="vidyapeethName" defaultText="Poornaprajna Vidyapeetha" />
            </h1>
            <p className="text-lg text-orange-700/80 max-w-3xl mx-auto">
              <TranslatedText textKey="vidyapeethTagline" defaultText="A center of excellence in Vedic education and spiritual guidance" />
            </p>
          </div>
        </div>
      </section>
      
      {/* Hero Image Section */}
      <section className="bg-[#FFF8E7] py-6 px-4">
        <div className="container max-w-[1400px] mx-auto">
          {isLoadingHeroImages ? (
            <div className="animate-pulse relative rounded-xl overflow-hidden shadow-lg bg-gray-300 h-[450px]"></div>
          ) : heroImages.length > 0 ? (
            // Use the enhanced HeroSection with carousel functionality
            <div className="rounded-xl overflow-hidden shadow-lg">
              <HeroSection
                title={<TranslatedText textKey="vidyapeethName" defaultText="Poornaprajna Vidyapeetha" />}
                subtitle={<TranslatedText textKey="spiritualJourneyBegins" defaultText="Your Spiritual Journey Begins Here" />}
                images={heroImages}
                height="md"
                showButton={false}
              />
            </div>
          ) : (
            // Fallback if no hero images are found
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <FormattedImage 
                src="/attached_assets/FB_IMG_1621519563855.jpg" 
                alt="Temple teaching session" 
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/70 to-transparent flex items-end">
                <div className="p-8 text-white">
                  <h2 className="text-3xl font-bold mb-2">
                    <TranslatedText textKey="traditionalTeachings" defaultText="Traditional Teachings" />
                  </h2>
                  <p className="text-xl max-w-3xl text-white/90">
                    <TranslatedText textKey="traditionalTeachingsDesc" defaultText="Experience the depth of ancient wisdom through authentic traditional education" />
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quick Links Grid */}
      <section className="py-8 px-4 bg-[#FFF5E1]">
        <div className="container max-w-[1400px] mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-orange-800">
            <TranslatedText textKey="quickLinks" defaultText="Quick Links" />
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.href} href={link.href}>
                  <Card className="hover:bg-[#FFF8E7] transition-colors cursor-pointer border-orange-100">
                    <CardContent className="p-4 text-center">
                      <Icon className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                      <p className="text-sm font-medium text-orange-800">
                        <TranslatedText textKey={link.labelKey} defaultText={link.defaultLabel} />
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Dashboard */}
      <section className="py-8 px-4 bg-[#FFF8E7]">
        <div className="container max-w-[1400px] mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-orange-800">
            <TranslatedText textKey="templeStatistics" defaultText="Temple Statistics" />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-orange-100 bg-[#FFF5E1]">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <Users className="h-10 w-10 text-orange-600" />
                  <div>
                    <p className="text-sm text-orange-700">
                      <TranslatedText textKey="dailyVisitors" defaultText="Daily Visitors" />
                    </p>
                    <p className="text-2xl font-bold text-orange-800">500+</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-[#FFF5E1]">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <BookOpen className="h-10 w-10 text-orange-600" />
                  <div>
                    <p className="text-sm text-orange-700">
                      <TranslatedText textKey="activePrograms" defaultText="Active Programs" />
                    </p>
                    <p className="text-2xl font-bold text-orange-800">{programs.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-[#FFF5E1]">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <CalendarDays className="h-10 w-10 text-orange-600" />
                  <div>
                    <p className="text-sm text-orange-700">
                      <TranslatedText textKey="dailyEvents" defaultText="Daily Events" />
                    </p>
                    <p className="text-2xl font-bold text-orange-800">{schedules.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-orange-100 bg-[#FFF5E1]">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <Heart className="h-10 w-10 text-orange-600" />
                  <div>
                    <p className="text-sm text-orange-700">
                      <TranslatedText textKey="monthlyDonations" defaultText="Monthly Donations" />
                    </p>
                    <p className="text-2xl font-bold text-orange-800">₹50K+</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Temple Schedule Table */}
      <section className="py-8 px-4 bg-[#FFF5E1]">
        <div className="container max-w-[1400px] mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-orange-800">
              <TranslatedText textKey="todaysTempleSchedule" defaultText="Today's Temple Schedule" />
            </h2>
            <Button variant="outline" asChild className="border-orange-200 text-orange-700 hover:bg-orange-50">
              <Link href="/temple">
                <TranslatedText textKey="viewAll" defaultText="View All" />
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <Card className="border-orange-100">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#FFF8E7]">
                    <TableHead className="text-orange-700">
                      <TranslatedText textKey="time" defaultText="Time" />
                    </TableHead>
                    <TableHead className="text-orange-700">
                      <TranslatedText textKey="service" defaultText="Service" />
                    </TableHead>
                    <TableHead className="hidden md:table-cell text-orange-700">
                      <TranslatedText textKey="description" defaultText="Description" />
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schedules.map((schedule) => (
                    <TableRow key={schedule.id} className="hover:bg-[#FFF8E7]">
                      <TableCell className="font-medium text-orange-800">{schedule.time}</TableCell>
                      <TableCell className="text-orange-700">
                        {getTranslatedValue(schedule.title, 'schedule_title_', currentLanguage)}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-orange-600">
                        {getTranslatedValue(schedule.description, 'schedule_desc_', currentLanguage)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Important Information & Contact */}
      <section className="py-8 px-4 bg-[#FFF8E7]">
        <div className="container max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-orange-800">
                <TranslatedText textKey="importantInformation" />
              </h2>
              <div className="space-y-4">
                <Card className="border-orange-100 bg-[#FFF5E1]">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <MapPin className="h-6 w-6 text-orange-600" />
                      <div>
                        <h3 className="font-medium text-orange-800">
                          <TranslatedText textKey="location" />
                        </h3>
                        <p className="text-sm text-orange-600">
                          <TranslatedText textKey="templeAddress" defaultText="123 Temple Street, City, State" />
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-orange-100 bg-[#FFF5E1]">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Clock className="h-6 w-6 text-orange-600" />
                      <div>
                        <h3 className="font-medium text-orange-800">
                          <TranslatedText textKey="templeTimings" />
                        </h3>
                        <p className="text-sm text-orange-600">
                          <TranslatedText textKey="templeTiming" defaultText="6:00 AM - 8:00 PM Daily" />
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-orange-100 bg-[#FFF5E1]">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Bell className="h-6 w-6 text-orange-600" />
                      <div>
                        <h3 className="font-medium text-orange-800">
                          <TranslatedText textKey="latestUpdates" />
                        </h3>
                        <p className="text-sm text-orange-600">
                          <TranslatedText textKey="checkCalendar" defaultText="Check our calendar for upcoming festivals" />
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6 text-orange-800">
                <TranslatedText textKey="contactUs" />
              </h2>
              <Card className="border-orange-100 bg-[#FFF5E1]">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center space-x-4">
                    <Phone className="h-6 w-6 text-orange-600" />
                    <div>
                      <h3 className="font-medium text-orange-800">
                        <TranslatedText textKey="phone" />
                      </h3>
                      <p className="text-sm text-orange-600">
                        <TranslatedText textKey="phoneNumber" defaultText="+1 (555) 123-4567" />
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Mail className="h-6 w-6 text-orange-600" />
                    <div>
                      <h3 className="font-medium text-orange-800">
                        <TranslatedText textKey="email" />
                      </h3>
                      <p className="text-sm text-orange-600">
                        <TranslatedText textKey="emailAddress" defaultText="info@poornaprajna.org" />
                      </p>
                    </div>
                  </div>
                  <Button className="w-full bg-orange-500 text-white hover:bg-orange-600" asChild>
                    <Link href="/contact">
                      <TranslatedText textKey="submit" />
                    </Link>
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