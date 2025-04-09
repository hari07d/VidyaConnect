import WellnessDashboard from "@/components/wellness/WellnessDashboard";
import { 
  Flower2, 
  Activity, 
  Heart, 
  Brain, 
  Dumbbell, 
  Calendar, 
  Scroll, 
  SunMedium, 
  Moon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FormattedImage } from "@/components/ui/formatted-image";

// For demo purposes, using a static userId. In a real app, this would come from authentication
const DEMO_USER_ID = "demo-user-123";

export default function WellnessDashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 pb-16">
      <div className="relative container pt-10 pb-16">
        {/* Decorative elements */}
        <div className="absolute right-0 -top-10 opacity-10">
          <FormattedImage src="/attached_assets/lord-vishnu-tilak-icon-hindu-sanatal-tilaka-free-vector.jpg" alt="" className="w-52 h-52" />
        </div>
        <div className="absolute left-0 bottom-0 opacity-10">
          <FormattedImage src="/attached_assets/balaji-shankha-1024x1024.jpg" alt="" className="w-40 h-40" />
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 rotate-180">
          <FormattedImage src="/attached_assets/balaji-chakra.jpg" alt="" className="w-40 h-40" />
        </div>
        
        {/* Page header with animated background glow */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 h-60 w-full bg-orange-100 opacity-20 blur-3xl rounded-full mx-auto"></div>
          <div className="mb-6 text-center relative z-10 py-8">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center shadow-md">
                <Activity className="h-8 w-8 text-orange-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-orange-800 mb-2">Your Wellness Journey</h1>
            <p className="text-orange-600 max-w-2xl mx-auto mt-2">
              Track your spiritual progress, set wellness goals, and monitor your physical and mental well-being
            </p>
            
            {/* Quick statistics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mt-8">
              <Card className="bg-white/80 backdrop-blur-sm border-orange-100">
                <CardContent className="p-4 text-center">
                  <div className="mx-auto w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                    <Flower2 className="h-5 w-5 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-800">89%</div>
                  <div className="text-xs text-orange-700">Meditation Score</div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/80 backdrop-blur-sm border-orange-100">
                <CardContent className="p-4 text-center">
                  <div className="mx-auto w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                    <Brain className="h-5 w-5 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-800">92%</div>
                  <div className="text-xs text-orange-700">Mental Peace</div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/80 backdrop-blur-sm border-orange-100">
                <CardContent className="p-4 text-center">
                  <div className="mx-auto w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                    <Heart className="h-5 w-5 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-800">85%</div>
                  <div className="text-xs text-orange-700">Physical Health</div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/80 backdrop-blur-sm border-orange-100">
                <CardContent className="p-4 text-center">
                  <div className="mx-auto w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                    <Dumbbell className="h-5 w-5 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-800">78%</div>
                  <div className="text-xs text-orange-700">Physical Activity</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="bg-white rounded-lg shadow-lg relative z-10 p-6 border border-orange-100">
          <WellnessDashboard userId={DEMO_USER_ID} />
        </div>
        
        {/* Wellness tips section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <Card className="border-orange-100 overflow-hidden bg-white/90">
            <div className="bg-gradient-to-r from-orange-600 to-orange-500 h-1.5 w-full"></div>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                  <SunMedium className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-bold text-orange-800">Morning Rituals</h3>
                  <p className="text-sm text-orange-800/70 mt-1">
                    Begin your day with Surya Namaskar (Sun Salutation) to energize your body and mind. 
                    Follow with 10 minutes of meditation to set a peaceful intention for the day.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Meditation</Badge>
                    <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Yoga</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-100 overflow-hidden bg-white/90">
            <div className="bg-gradient-to-r from-orange-600 to-orange-500 h-1.5 w-full"></div>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                  <Scroll className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-bold text-orange-800">Spiritual Readings</h3>
                  <p className="text-sm text-orange-800/70 mt-1">
                    Set aside 20 minutes daily to read sacred texts like the Bhagavad Gita. 
                    Reflect on one verse deeply rather than rushing through many passages.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Spiritual</Badge>
                    <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Knowledge</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-100 overflow-hidden bg-white/90">
            <div className="bg-gradient-to-r from-orange-600 to-orange-500 h-1.5 w-full"></div>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                  <Moon className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-bold text-orange-800">Evening Practice</h3>
                  <p className="text-sm text-orange-800/70 mt-1">
                    End your day with 15 minutes of gentle stretching and breathing exercises. 
                    Practice gratitude by noting three blessings from your day.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Mindfulness</Badge>
                    <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Gratitude</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Wellness Calendar Preview */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6 border border-orange-100 relative z-10">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-orange-600" />
              <h3 className="font-bold text-orange-800">Upcoming Wellness Activities</h3>
            </div>
            <Button className="bg-orange-600 hover:bg-orange-700 text-sm">
              View Full Calendar
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "Sunrise Meditation",
                date: "Tomorrow, 6:00 AM",
                location: "Temple Garden",
                category: "Meditation"
              },
              {
                title: "Bhagavad Gita Study",
                date: "Thursday, 5:30 PM",
                location: "Main Hall",
                category: "Spiritual"
              },
              {
                title: "Yoga & Pranayama",
                date: "Saturday, 7:30 AM",
                location: "Wellness Center",
                category: "Physical"
              }
            ].map((event, i) => (
              <Card key={i} className="border-orange-100">
                <CardContent className="p-4">
                  <h4 className="font-medium text-orange-800">{event.title}</h4>
                  <div className="flex items-center gap-1 text-xs text-orange-600 mt-1">
                    <Calendar className="h-3 w-3" />
                    <span>{event.date}</span>
                  </div>
                  <p className="text-xs text-orange-800/70 mt-1">{event.location}</p>
                  <div className="mt-2">
                    <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100 text-xs">
                      {event.category}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Bottom section with help text */}
        <div className="mt-12 text-center relative z-10 bg-orange-50 rounded-lg p-8 border border-orange-100">
          <div className="inline-flex items-center justify-center gap-2 text-orange-600 mb-3">
            <Heart className="h-6 w-6" />
            <span className="font-medium text-lg">Wellness Support</span>
          </div>
          <p className="text-sm text-orange-800/80 max-w-2xl mx-auto mb-4">
            Your wellness journey is sacred. Set meaningful goals, track your progress, and celebrate your growth. 
            For personalized guidance, please reach out to our wellness coordinators at the temple.
          </p>
          <Button variant="outline" className="border-orange-200 text-orange-700 hover:bg-orange-50">
            Schedule a Consultation
          </Button>
        </div>
      </div>
    </div>
  );
}
