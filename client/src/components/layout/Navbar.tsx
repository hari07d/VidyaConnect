import { Link } from "wouter";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      <div className="w-full bg-gradient-to-r from-orange-600 via-orange-500 to-orange-700 text-white">
        <div className="container mx-auto flex items-center justify-between py-3">
          <div className="flex items-center gap-6">
            <Link href="/">
              <img 
                src="/temple-logo.png"
                alt="Temple Logo"
                className="h-16 w-16 object-cover"
              />
            </Link>
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-wide">Poornaprajna Vidyapeetha</span>
              <span className="text-lg font-medium">A Center for Vedic Learning</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              className="text-white hover:text-white/90 hover:bg-white/10"
            >
              Login
            </Button>
          </div>
        </div>
      </div>
      <div className="border-b bg-white">
        <div className="container mx-auto">
          <nav className="flex items-center h-12">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                <NavigationMenuItem>
                  <Link href="/">
                    <Button variant="ghost">Home</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/about">
                    <Button variant="ghost">About</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/courses">
                    <Button variant="ghost">Courses</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/faculty">
                    <Button variant="ghost">Faculty</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/research">
                    <Button variant="ghost">Research</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/facilities">
                    <Button variant="ghost">Facilities</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/contact">
                    <Button variant="ghost">Contact</Button>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
        </div>
      </div>
    </header>
  );
}