import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Home,
  Info,
  FileText,
  BookOpen,
  Users,
  Bell,
  Video,
  Building,
  Heart,
  LogIn,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Temple Banner */}
      <div className="w-full">
        <img 
          src="../../../attached_assets/Screenshot (292).png" 
          alt="Temple Banner"
          className="w-full h-[140px] object-cover"
        />
      </div>

      {/* Navigation Bar */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto">
          <nav className="flex items-center justify-between h-16">
            {/* Left side navigation items */}
            <div className="flex items-center space-x-8">
              <Link href="/">
                <a className="flex items-center text-gray-700 hover:text-primary">
                  <Home className="h-4 w-4 mr-2" />
                  <span>Home</span>
                </a>
              </Link>
              <Link href="/about">
                <a className="flex items-center text-gray-700 hover:text-primary">
                  <Info className="h-4 w-4 mr-2" />
                  <span>About TTD</span>
                </a>
              </Link>
              <Link href="/services">
                <a className="flex items-center text-gray-700 hover:text-primary">
                  <FileText className="h-4 w-4 mr-2" />
                  <span>Online Services</span>
                </a>
              </Link>
              <Link href="/ebooks">
                <a className="flex items-center text-gray-700 hover:text-primary">
                  <BookOpen className="h-4 w-4 mr-2" />
                  <span>eBooks</span>
                </a>
              </Link>
              <Link href="/news">
                <a className="flex items-center text-gray-700 hover:text-primary">
                  <Bell className="h-4 w-4 mr-2" />
                  <span>News</span>
                </a>
              </Link>
              <Link href="/svbc">
                <a className="flex items-center text-gray-700 hover:text-primary">
                  <Video className="h-4 w-4 mr-2" />
                  <span>SVBC</span>
                </a>
              </Link>
              <Link href="/temples">
                <a className="flex items-center text-gray-700 hover:text-primary">
                  <Building className="h-4 w-4 mr-2" />
                  <span>Temples</span>
                </a>
              </Link>
              <Link href="/social">
                <a className="flex items-center text-gray-700 hover:text-primary">
                  <Heart className="h-4 w-4 mr-2" />
                  <span>Social Service</span>
                </a>
              </Link>
            </div>

            {/* Right side - Login button */}
            <div>
              <Button variant="outline" size="sm" className="flex items-center">
                <LogIn className="h-4 w-4 mr-2" />
                <span>Login</span>
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}