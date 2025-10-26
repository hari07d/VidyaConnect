import { Link } from "wouter";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { MapPin, Church, BookOpen, Flame, Sun, FileText, Crown, Info, ExternalLink, Clock, Bell } from "lucide-react";
import { SiFacebook, SiInstagram, SiYoutube, SiX } from "react-icons/si";

export default function Footer() {
  return (
    <footer>
      {/* Poornaprajna Pathashala Apps Section */}
      <section className="py-8 sm:py-12 px-3 sm:px-4 bg-gradient-to-b from-blue-600 to-indigo-700 relative overflow-hidden">
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 bg-white opacity-10" style={{
          clipPath: 'polygon(0 50%, 25% 40%, 50% 50%, 75% 60%, 100% 50%, 100% 100%, 0 100%)'
        }}></div>
        
        <div className="container max-w-[1400px] mx-auto relative z-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 text-white text-center">
            Poornaprajna Pathashala Apps
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8">
            {/* App 1: Main Temple App */}
            <div className="flex flex-col items-center group">
              <div className="relative mb-3">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                  <img 
                    src="/attached_assets/ppvp_logo.png" 
                    alt="Poornaprajna Pathashala Logo" 
                    className="w-full h-full object-cover scale-125"
                  />
                </div>
              </div>
              <p className="text-white text-xs sm:text-sm font-medium text-center mb-3">Poornaprajna Patashala</p>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="rounded-full w-8 h-8 p-0" title="Info">
                  <Info className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="rounded-full w-8 h-8 p-0" 
                  title="Download"
                  asChild
                >
                  <a href="https://poornaprajnavidyapeetha.org/" target="_blank" rel="noopener noreferrer" data-testid="link-poornaprajna-app">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* App 2: PPSM Research */}
            <div className="flex flex-col items-center group">
              <div className="relative mb-3">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                  <img 
                    src="/attached_assets/image_1761462355004.png" 
                    alt="PPSM Logo" 
                    className="w-full h-full object-cover scale-125"
                  />
                </div>
              </div>
              <p className="text-white text-xs sm:text-sm font-medium text-center mb-3">PPSM Research</p>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="rounded-full w-8 h-8 p-0" title="Info">
                  <Info className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="rounded-full w-8 h-8 p-0" 
                  title="Visit"
                  asChild
                >
                  <a href="https://ppsm.res.in/" target="_blank" rel="noopener noreferrer" data-testid="link-ppsm-research">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* App 3: VVSRI */}
            <div className="flex flex-col items-center group">
              <div className="relative mb-3">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                  <img 
                    src="/attached_assets/vvsri_logo.jpeg" 
                    alt="VVSRI Logo" 
                    className="w-full h-full object-cover scale-125"
                  />
                </div>
              </div>
              <p className="text-white text-xs sm:text-sm font-medium text-center mb-3">VVSRI Delhi</p>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="rounded-full w-8 h-8 p-0" title="Info">
                  <Info className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="rounded-full w-8 h-8 p-0" 
                  title="Visit"
                  asChild
                >
                  <a href="https://vvsri.org/" target="_blank" rel="noopener noreferrer" data-testid="link-vvsri">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* App 4: Sandhyavandanam */}
            <div className="flex flex-col items-center group">
              <div className="relative mb-3">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Sun className="h-10 w-10 sm:h-12 sm:w-12 text-orange-600" />
                </div>
              </div>
              <p className="text-white text-xs sm:text-sm font-medium text-center mb-3">Sandhyavandanam</p>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="rounded-full w-8 h-8 p-0" title="Info">
                  <Info className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="secondary" className="rounded-full w-8 h-8 p-0" title="Download">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* App 5: Publications */}
            <div className="flex flex-col items-center group">
              <div className="relative mb-3">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileText className="h-10 w-10 sm:h-12 sm:w-12 text-orange-600" />
                </div>
              </div>
              <p className="text-white text-xs sm:text-sm font-medium text-center mb-3">Publications</p>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="rounded-full w-8 h-8 p-0" title="Info">
                  <Info className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="rounded-full w-8 h-8 p-0" 
                  title="Visit"
                  asChild
                >
                  <a href="https://ppsm.res.in/ppsm_publications.php" target="_blank" rel="noopener noreferrer" data-testid="link-publications">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* App 6: Prajna Journals */}
            <div className="flex flex-col items-center group">
              <div className="relative mb-3">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Crown className="h-10 w-10 sm:h-12 sm:w-12 text-orange-600" />
                </div>
              </div>
              <p className="text-white text-xs sm:text-sm font-medium text-center mb-3">Prajna Journals</p>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="rounded-full w-8 h-8 p-0" title="Info">
                  <Info className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="rounded-full w-8 h-8 p-0" 
                  title="Visit"
                  asChild
                >
                  <a href="https://ppsm.res.in/journals.php" target="_blank" rel="noopener noreferrer" data-testid="link-journals">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traditional Footer */}
      <div className="bg-muted/50 py-8">
        <div className="container px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          <div className="pl-4 md:pl-6">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/temple">Temple</Link></li>
              <li><Link href="/education">Education</Link></li>
              <li><Link href="/activities">Activities</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Temple Timings
            </h3>
            <div className="space-y-2 text-sm">
              <p>Morning: 6:00 AM - 12:00 PM</p>
              <p>Evening: 4:00 PM - 8:00 PM</p>
              <p className="text-muted-foreground mt-3">All days of the week</p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Latest Updates
            </h3>
            <div className="space-y-2 text-sm">
              <p>Check our calendar for upcoming festivals and special events</p>
              <Link href="/activities" className="text-primary hover:underline block mt-2">
                View All Activities →
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <address className="not-italic text-sm space-y-1">
              <p>Poornaprajna Pathashala</p>
              <p>Dr.Sri Vishwesha Theertha Swamiji Road</p>
              <p>Pathashala Circle, Katriguppa</p>
              <p>Bangalore-560070</p>
            </address>
            <a 
              href="https://maps.app.goo.gl/EhxMf4NzApVih4Hp6?g_st=aw" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-sm text-primary hover:underline"
            >
              <MapPin className="h-4 w-4" />
              View on Google Maps
            </a>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex flex-col gap-3">
              <a 
                href="https://facebook.com/poornaprajna.vidyapeethapratishthana" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-600 transition-colors"
              >
                <SiFacebook className="h-5 w-5" />
                <span className="text-sm">Facebook</span>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-pink-600 transition-colors"
              >
                <SiInstagram className="h-5 w-5" />
                <span className="text-sm">Instagram</span>
              </a>
              <a 
                href="https://www.youtube.com/@ppvp_bangalore" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-red-600 transition-colors"
              >
                <SiYoutube className="h-5 w-5" />
                <span className="text-sm">YouTube</span>
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <SiX className="h-5 w-5" />
                <span className="text-sm">X (Twitter)</span>
              </a>
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Poornaprajna Pathashala. All rights reserved.
        </p>
        </div>
      </div>
    </footer>
  );
}
