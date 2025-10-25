import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormattedImage } from "@/components/ui/formatted-image";
import HeroSection from "@/components/HeroSection";
import TranslatedText from "@/components/TranslatedText";
import { useLanguage } from "@/hooks/use-language";
import { SevaIcon } from "@/components/icons/SevaIcon";
import { DonationIcon } from "@/components/icons/DonationIcon";
import { KalyanaVedikaIcon } from "@/components/icons/KalyanaVedikaIcon";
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
  ExternalLink,
  Coins,
  Building2,
  Sun,
  Moon,
  Crown,
  Flower,
  Flame,
  Wheat,
  Flower2,
  Church
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

  // Fetch hero images for home page
  const { 
    data: heroImages = [], 
    isLoading: heroLoading,
    error: heroError,
    refetch: refetchHeroImages 
  } = useQuery({
    queryKey: ['hero-images', 'home'],
    queryFn: async () => {
      console.log("Fetching hero images for home page");
      
      try {
        // Always fetch from the primary endpoint that handles page filtering properly
        const response = await fetch('/api/hero-images?page=home', {
          cache: 'no-cache',
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
          }
        });
        
        if (!response.ok) {
          throw new Error(`Failed to fetch hero images: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Hero images fetched:", data);
        
        // Ensure we always have an array
        return Array.isArray(data) ? data : [];
        
      } catch (error) {
        console.error("Error fetching hero images:", error);
        return [];
      }
    },
    staleTime: 30000, // Consider data stale after 30 seconds
    refetchInterval: 30000, // Refetch every 30 seconds
    refetchOnWindowFocus: true, // Refetch when window regains focus
    refetchOnMount: true, // Always refetch on component mount
  });

  // Define the type for quick links with translation keys
  interface QuickLink {
    icon: React.ComponentType<any>;
    labelKey: string;
    defaultLabel: string;
    href: string;
  }

  const quickLinks: QuickLink[] = [
    // Exact sequence as requested by user
    { icon: Sun, labelKey: "dailyPujaSevas", defaultLabel: "Daily Pooja Seva", href: "/seva-booking?category=daily-puja" },
    { icon: Crown, labelKey: "specialOccasionSevas", defaultLabel: "Special Occasion Sevas", href: "/seva-booking?category=festival" },
    { icon: DonationIcon, labelKey: "donations", defaultLabel: "Donations", href: "/donations" },
    { icon: Heart, labelKey: "eHundi", defaultLabel: "e-Hundi", href: "/donations?type=hundi" },
    { icon: BookOpen, labelKey: "vedicChantingSevas", defaultLabel: "Vedic Chanting Sevas", href: "/seva-booking?category=chanting" },
    { icon: Wheat, labelKey: "foodOfferingSevas", defaultLabel: "Annadana Seva", href: "/seva-booking?category=naivedya" },
    { icon: Info, labelKey: "templeInformation", defaultLabel: "Temple Information", href: "/temple" },
    { icon: KalyanaVedikaIcon, labelKey: "kalyanavedika", defaultLabel: "Kalyana Vedika", href: "/online-puja" },
    { icon: Download, labelKey: "downloads", defaultLabel: "Downloads", href: "/downloads" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FFF8E7]"> {/* Main background cream color */}
      {/* Banner Section */}
      <section className="relative py-4 sm:py-8 px-3 sm:px-4 bg-gradient-to-r from-[#FFF2D9] via-[#FFF5E1] to-[#FFF8E7]">
        <div className="container max-w-[1400px] mx-auto">
          <div className="text-center space-y-2 sm:space-y-4">
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-orange-800">
              <TranslatedText textKey="vidyapeethName" defaultText="Poornaprajna Vidyapeetha" />
            </h1>
            <p className="text-sm sm:text-lg text-orange-700/80 max-w-3xl mx-auto px-2">
              <TranslatedText textKey="vidyapeethTagline" defaultText="A center of excellence in Vedic education and spiritual guidance" />
            </p>
          </div>
        </div>
      </section>

      {/* Hero Image Section */}
      <section className="bg-[#FFF8E7] py-3 sm:py-6 px-3 sm:px-4">
        <div className="hero-container max-w-[1400px] mx-auto">
          {heroLoading ? (
            <div className="animate-pulse relative rounded-lg sm:rounded-xl overflow-hidden shadow-lg bg-gray-300 h-[250px] sm:h-[450px]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-orange-600 text-sm sm:text-base">Loading hero images...</div>
              </div>
            </div>
          ) : heroImages && heroImages.length > 0 ? (
            // Use database images
            <div className="shadow-lg">
              <HeroSection
                title={<TranslatedText textKey="vidyapeethName" defaultText="Poornaprajna Vidyapeetha" />}
                subtitle={<TranslatedText textKey="spiritualJourneyBegins" defaultText="Your Spiritual Journey Begins Here" />}
                images={heroImages}
                showButton={false}
              />
            </div>
          ) : (
            // Show placeholder when no images are available
            <div className="relative rounded-lg sm:rounded-xl overflow-hidden shadow-lg bg-gradient-to-r from-orange-100 to-orange-50 p-4 sm:p-8 text-center">
              <h2 className="text-xl sm:text-3xl font-bold mb-3 sm:mb-4 text-orange-800">
                <TranslatedText textKey="vidyapeethName" defaultText="Poornaprajna Vidyapeetha" />
              </h2>
              <p className="text-sm sm:text-xl text-orange-700 max-w-3xl mx-auto">
                <TranslatedText textKey="vidyapeethTagline" defaultText="A center of excellence in Vedic education and spiritual guidance" />
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Quick Links Grid */}
      <section className="py-6 sm:py-10 px-3 sm:px-4 bg-[#FFF5E1]">
        <div className="container max-w-[1400px] mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-8 text-orange-800 text-center">
            <TranslatedText textKey="quickLinks" defaultText="Quick Links" />
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-4">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Link key={link.href} href={link.href}>
                  <Card className="hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer border-orange-100 bg-gradient-to-br from-white to-orange-50 overflow-hidden group relative min-h-[110px] sm:h-[135px] flex flex-col items-center justify-center">
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-12 sm:w-16 h-12 sm:h-16 bg-orange-100 rounded-full -mr-6 sm:-mr-8 -mt-6 sm:-mt-8 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-0 left-0 w-8 sm:w-12 h-8 sm:h-12 bg-orange-100 rounded-full -ml-4 sm:-ml-6 -mb-4 sm:-mb-6 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    <CardContent className="p-2 sm:p-4 text-center relative z-10 flex flex-col items-center justify-center">
                      <div className="bg-white rounded-full p-2 sm:p-3 shadow-sm group-hover:shadow-md transition-all mb-2 sm:mb-3 group-hover:bg-orange-50">
                        <Icon className="h-6 w-6 sm:h-10 sm:w-10 text-orange-600" />
                      </div>
                      <p className="text-[11px] sm:text-sm font-medium text-orange-800 group-hover:text-orange-700 leading-tight">
                        <TranslatedText textKey={link.labelKey} defaultText={link.defaultLabel} />
                      </p>
                    </CardContent>

                    {/* Bottom accent bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 sm:h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Dashboard */}
      <section className="py-4 sm:py-8 px-3 sm:px-4 bg-[#FFF8E7]">
        <div className="container max-w-[1400px] mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-orange-800">
            <TranslatedText textKey="templeStatistics" defaultText="Temple Statistics" />
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            <Card className="border-orange-100 bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden relative group hover:shadow-lg transition-shadow">
              <CardContent className="p-3 sm:p-6 z-10 relative">
                <div className="absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 bg-orange-500/10 rounded-full -mr-6 sm:-mr-8 -mt-6 sm:-mt-8 z-0"></div>
                <div className="absolute bottom-0 left-0 w-12 sm:w-16 h-12 sm:h-16 bg-orange-500/5 rounded-full -ml-3 sm:-ml-4 -mb-3 sm:-mb-4 z-0"></div>

                <div className="flex flex-col items-center text-center space-y-1.5 sm:space-y-3 z-10">
                  <div className="bg-white rounded-full p-2 sm:p-3 shadow-md mb-1 sm:mb-2 group-hover:shadow-lg transition-shadow">
                    <Users className="h-5 w-5 sm:h-8 sm:w-8 text-orange-600" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-orange-700">
                    <TranslatedText textKey="dailyVisitors" defaultText="Daily Visitors" />
                  </p>
                  <p className="text-xl sm:text-3xl font-bold text-orange-800">500+</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-100 bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden relative group hover:shadow-lg transition-shadow">
              <CardContent className="p-3 sm:p-6 z-10 relative">
                <div className="absolute top-0 left-0 w-14 sm:w-20 h-14 sm:h-20 bg-orange-500/10 rounded-full -ml-5 sm:-ml-6 -mt-5 sm:-mt-6 z-0"></div>
                <div className="absolute bottom-0 right-0 w-12 sm:w-16 h-12 sm:h-16 bg-orange-500/5 rounded-full -mr-3 sm:-mr-4 -mb-3 sm:-mb-4 z-0"></div>

                <div className="flex flex-col items-center text-center space-y-1.5 sm:space-y-3 z-10">
                  <div className="bg-white rounded-full p-2 sm:p-3 shadow-md mb-1 sm:mb-2 group-hover:shadow-lg transition-shadow">
                    <BookOpen className="h-5 w-5 sm:h-8 sm:w-8 text-orange-600" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-orange-700">
                    <TranslatedText textKey="activePrograms" defaultText="Active Programs" />
                  </p>
                  <p className="text-xl sm:text-3xl font-bold text-orange-800">{programs.length}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-100 bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden relative group hover:shadow-lg transition-shadow">
              <CardContent className="p-3 sm:p-6 z-10 relative">
                <div className="absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 bg-orange-500/10 rounded-full -mr-6 sm:-mr-8 -mt-6 sm:-mt-8 z-0"></div>
                <div className="absolute bottom-0 left-0 w-12 sm:w-16 h-12 sm:h-16 bg-orange-500/5 rounded-full -ml-3 sm:-ml-4 -mb-3 sm:-mb-4 z-0"></div>

                <div className="flex flex-col items-center text-center space-y-1.5 sm:space-y-3 z-10">
                  <div className="bg-white rounded-full p-2 sm:p-3 shadow-md mb-1 sm:mb-2 group-hover:shadow-lg transition-shadow">
                    <CalendarDays className="h-5 w-5 sm:h-8 sm:w-8 text-orange-600" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-orange-700">
                    <TranslatedText textKey="dailyEvents" defaultText="Daily Events" />
                  </p>
                  <p className="text-xl sm:text-3xl font-bold text-orange-800">{schedules.length}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-100 bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden relative group hover:shadow-lg transition-shadow">
              <CardContent className="p-3 sm:p-6 z-10 relative">
                <div className="absolute top-0 left-0 w-14 sm:w-20 h-14 sm:h-20 bg-orange-500/10 rounded-full -ml-5 sm:-ml-6 -mt-5 sm:-mt-6 z-0"></div>
                <div className="absolute bottom-0 right-0 w-12 sm:w-16 h-12 sm:h-16 bg-orange-500/5 rounded-full -mr-3 sm:-mr-4 -mb-3 sm:-mb-4 z-0"></div>

                <div className="flex flex-col items-center text-center space-y-1.5 sm:space-y-3 z-10">
                  <div className="bg-white rounded-full p-2 sm:p-3 shadow-md mb-1 sm:mb-2 group-hover:shadow-lg transition-shadow">
                    <Heart className="h-5 w-5 sm:h-8 sm:w-8 text-orange-600" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-orange-700">
                    <TranslatedText textKey="monthlyDonations" defaultText="Monthly Donations" />
                  </p>
                  <p className="text-xl sm:text-3xl font-bold text-orange-800">₹50K+</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Spiritual Programs */}
      <section className="py-4 sm:py-8 px-3 sm:px-4 bg-[#FFF5E1]">
        <div className="container max-w-[1400px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-8 gap-2 sm:gap-0">
            <h2 className="text-lg sm:text-2xl font-bold text-orange-800">
              <TranslatedText textKey="featuredPrograms" defaultText="Featured Spiritual Programs" />
            </h2>
            <Button variant="outline" asChild className="border-orange-200 text-orange-700 hover:bg-orange-50 text-xs sm:text-sm">
              <Link href="/programs">
                <span className="hidden sm:inline"><TranslatedText textKey="exploreAllPrograms" defaultText="Explore All Programs" /></span>
                <span className="sm:hidden"><TranslatedText textKey="viewAll" defaultText="View All" /></span>
                <ExternalLink className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.slice(0, 3).map((program, index) => (
              <Card key={program.id || index} className="border-orange-100 bg-white overflow-hidden hover:shadow-lg transition-shadow relative">
                {/* Top decorative banner */}
                <div className="h-3 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600"></div>

                {/* Content */}
                <CardContent className="p-6 pt-7 relative z-10">
                  {/* Oval shape accent in background */}
                  <div className="absolute right-0 top-0 rounded-full bg-orange-100 w-32 h-32 -mt-10 -mr-10 z-0"></div>

                  <div className="relative z-10">
                    <div className="bg-orange-100 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                      {index % 3 === 0 ? (
                        <BookOpen className="h-7 w-7 text-orange-600" />
                      ) : index % 3 === 1 ? (
                        <Users className="h-7 w-7 text-orange-600" />
                      ) : (
                        <CalendarDays className="h-7 w-7 text-orange-600" />
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-orange-800 mb-3">{program.name}</h3>
                    <p className="text-sm text-orange-700 mb-4 line-clamp-3">{program.description}</p>

                    <div className="flex items-center justify-between pt-3 border-t border-orange-100">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-orange-500" />
                        <span className="text-xs text-orange-600">{program.duration || "8 weeks"}</span>
                      </div>

                      <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700 p-0 h-auto">
                        <TranslatedText textKey="learnMore" defaultText="Learn More" />
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Temple Activities */}
      <section className="py-4 sm:py-8 px-3 sm:px-4 bg-[#FFF8E7]">
        <div className="container max-w-[1400px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-0">
            <h2 className="text-lg sm:text-2xl font-bold text-orange-800">
              <TranslatedText textKey="featuredActivities" defaultText="Featured Temple Activities" />
            </h2>
            <Button variant="outline" asChild className="border-orange-200 text-orange-700 hover:bg-orange-50 text-xs sm:text-sm">
              <Link href="/activities">
                <span className="hidden sm:inline"><TranslatedText textKey="viewAllActivities" defaultText="View All Activities" /></span>
                <span className="sm:hidden"><TranslatedText textKey="viewAll" defaultText="View All" /></span>
                <ExternalLink className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {activities.slice(0, 3).map((activity, index) => (
              <Card key={activity.id} className="overflow-hidden border-orange-100 hover:shadow-lg transition-shadow group">
                <div className="relative h-48 bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden">
                  {/* Decorative pattern overlay */}
                  <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PHBhdGggZD0iTTM2IDE4Yy02LjYyNyAwLTEyIDUuMzczLTEyIDEyczUuMzczIDEyIDEyIDEyIDEyLTUuMzczIDEyLTEyLTUuMzczLTEyLTEyLTEyem0tMTItNmE2IDYgMCAwIDAtNiA2djZhNiA2IDAgMCAwIDYgNmg2YTYgNiAwIDAgMCA2LTZ2LTZhNiA2IDAgMCAwLTYtNmgtNnoiIGZpbGw9IiNmOTczMTYiLz48L2c+PC9zdmc+')] scale-150"></div>

                  {/* Activity icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {index === 0 ? (
                      <Users className="h-20 w-20 text-orange-600/30 group-hover:text-orange-600/60 transition-colors" />
                    ) : index === 1 ? (
                      <BookOpen className="h-20 w-20 text-orange-600/30 group-hover:text-orange-600/60 transition-colors" />
                    ) : (
                      <Heart className="h-20 w-20 text-orange-600/30 group-hover:text-orange-600/60 transition-colors" />
                    )}
                  </div>

                  {/* Date badge */}
                  <div className="absolute top-4 right-4 bg-white shadow-md rounded-lg px-3 py-1 text-sm font-medium text-orange-800">
                    {activity.date}
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-xl text-orange-800 group-hover:text-orange-600 transition-colors">
                    {activity.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-orange-700/90 line-clamp-3">
                    {activity.description}
                  </p>

                  <div className="bg-orange-50 p-3 rounded-lg">
                    <h4 className="text-sm font-medium text-orange-800 mb-1">Impact</h4>
                    <p className="text-xs text-orange-700/80">{activity.impact}</p>
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-2 border-orange-200 text-orange-700 hover:bg-orange-50"
                  >
                    <TranslatedText textKey="learnMore" defaultText="Learn More" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Temple Schedule Table */}
      <section className="py-4 sm:py-8 px-3 sm:px-4 bg-[#FFF5E1]">
        <div className="container max-w-[1400px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-0">
            <h2 className="text-lg sm:text-2xl font-bold text-orange-800">
              <TranslatedText textKey="todaysTempleSchedule" defaultText="Today's Temple Schedule" />
            </h2>
            <Button variant="outline" asChild className="border-orange-200 text-orange-700 hover:bg-orange-50 text-xs sm:text-sm">
              <Link href="/temple">
                <TranslatedText textKey="viewAll" defaultText="View All" />
                <ExternalLink className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Link>
            </Button>
          </div>
          <Card className="border-orange-100">
            <CardContent className="p-0 overflow-x-auto">
              <Table className="text-xs sm:text-sm">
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

      {/* Join Our Community Section */}
      <section className="py-16 bg-gradient-to-br from-saffron-50 to-orange-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <h2 className="text-4xl font-bold text-orange-800 mb-4">
                <TranslatedText textKey="joinOurSpiritualCommunity" defaultText="Join Our Spiritual Community" />
              </h2>
              <p className="text-xl text-orange-700 mb-6">
                <TranslatedText textKey="devoteeCommunityDescription" defaultText="Become part of our spiritual family and embark on a journey of devotion, service, and spiritual growth" />
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="border-orange-200 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-orange-800 mb-2">
                    <TranslatedText textKey="spiritualCommunity" defaultText="Spiritual Community" />
                  </h3>
                  <p className="text-sm text-orange-600">
                    <TranslatedText textKey="connectWithDevotees" defaultText="Connect with like-minded devotees and spiritual seekers" />
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-orange-200 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Heart className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-orange-800 mb-2">
                    <TranslatedText textKey="personalizedSevas" defaultText="Personalized Sevas" />
                  </h3>
                  <p className="text-sm text-orange-600">
                    <TranslatedText textKey="customSevaExperience" defaultText="Enjoy customized seva experiences based on your spiritual preferences" />
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-orange-200 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <BookOpen className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-orange-800 mb-2">
                    <TranslatedText textKey="spiritualGrowth" defaultText="Spiritual Growth" />
                  </h3>
                  <p className="text-sm text-orange-600">
                    <TranslatedText textKey="trackSpiritualJourney" defaultText="Track your spiritual journey and achievements" />
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg text-lg px-8 py-3"
                asChild
              >
                <Link href="/devotee-registration">
                  <Users className="h-5 w-5 mr-2" />
                  <TranslatedText textKey="joinNow" defaultText="Register as Devotee" />
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="border-orange-500 text-orange-700 hover:bg-orange-50 transition-all duration-300 text-lg px-8 py-3"
                asChild
              >
                <Link href="/seva-booking">
                  <SevaIcon className="h-5 w-5 mr-2" />
                  <TranslatedText textKey="bookSeva" defaultText="Book Seva" />
                </Link>
              </Button>
            </div>
          </div>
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
                      <div className="flex-1">
                        <h3 className="font-medium text-orange-800">
                          <TranslatedText textKey="location" />
                        </h3>
                        <p className="text-sm text-orange-600">
                          <TranslatedText textKey="templeAddress" defaultText="123 Temple Street, City, State" />
                        </p>
                        <a 
                          href="https://maps.app.goo.gl/EhxMf4NzApVih4Hp6?g_st=aw" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-2 text-xs text-orange-700 hover:text-orange-900 hover:underline font-medium"
                          data-testid="link-home-location-map"
                        >
                          <MapPin className="h-3 w-3" />
                          View on Google Maps
                        </a>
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
                      <p className="text-sm text-orange-600">+91 7892380257</p>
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

      {/* Quick Links Section */}
      <section className="py-12 px-4 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="container max-w-[1400px] mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-orange-800 mb-2">Quick Links</h2>
            <p className="text-orange-600">Explore our temple services and resources</p>
          </div>

          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-white border border-orange-200">
              <TabsTrigger 
                value="about" 
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                data-testid="tab-about"
              >
                <Info className="h-4 w-4 mr-2" />
                About & Info
              </TabsTrigger>
              <TabsTrigger 
                value="services" 
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                data-testid="tab-services"
              >
                <Heart className="h-4 w-4 mr-2" />
                Services
              </TabsTrigger>
              <TabsTrigger 
                value="programs" 
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                data-testid="tab-programs"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Programs
              </TabsTrigger>
              <TabsTrigger 
                value="resources" 
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                data-testid="tab-resources"
              >
                <FileText className="h-4 w-4 mr-2" />
                Resources
              </TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Building2 className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">About Temple</h3>
                    <p className="text-sm text-gray-600 mb-4">Learn about our heritage and history</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/about">Learn More</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <MapPin className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Visit Us</h3>
                    <p className="text-sm text-gray-600 mb-4">Find directions and timings</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/contact">Get Directions</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Phone className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Contact</h3>
                    <p className="text-sm text-gray-600 mb-4">Get in touch with us</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/contact">Contact Us</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="services" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <SevaIcon className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Seva Booking</h3>
                    <p className="text-sm text-gray-600 mb-4">Book temple sevas and pujas</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/seva-booking">Book Now</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <DonationIcon className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Donations</h3>
                    <p className="text-sm text-gray-600 mb-4">Contribute to temple activities</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/donations">Donate Now</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Church className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Live Stream</h3>
                    <p className="text-sm text-gray-600 mb-4">Watch live temple darshan</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/live-stream">Watch Live</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="programs" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <BookOpen className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Education</h3>
                    <p className="text-sm text-gray-600 mb-4">Vedic studies and learning programs</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/education">Explore Programs</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Users className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Social Activities</h3>
                    <p className="text-sm text-gray-600 mb-4">Community service and events</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/social-activities">View Activities</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <CalendarDays className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Events Calendar</h3>
                    <p className="text-sm text-gray-600 mb-4">Upcoming festivals and celebrations</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/temple">View Calendar</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="resources" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <FileText className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Downloads</h3>
                    <p className="text-sm text-gray-600 mb-4">Brochures and information sheets</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/about">View Downloads</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Bell className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-800 mb-2">Notifications</h3>
                    <p className="text-sm text-gray-600 mb-4">Stay updated with announcements</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/notifications">View Updates</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-orange-200 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Heart className="h-8 w-8 text-orange-600 mb-3" />
                    <h3 className="font-semibold text-orange-808 mb-2">Devotee Portal</h3>
                    <p className="text-sm text-gray-600 mb-4">Register and manage your profile</p>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/devotee-registration">Register Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}