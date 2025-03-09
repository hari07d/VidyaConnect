import { Link } from "wouter";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="w-full bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <div className="container mx-auto flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <img 
              src="./attached_assets/WhatsApp Image 2025-03-09 at 12.10.15 PM.jpeg"
              alt="Temple Logo"
              className="h-12 w-12 rounded-full"
            />
            <div className="flex flex-col">
              <span className="text-xl font-semibold">Namaskaram Pilgrim</span>
              <span className="text-lg">Om Namo Venkatesaya</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-white">Log Out</Button>
          </div>
        </div>
      </div>
      <div className="border-b bg-background">
        <div className="container mx-auto">
          <nav className="flex items-center justify-between h-16">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/">
                    <Button variant="ghost">Home</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/temple">
                    <Button variant="ghost">Temple</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/education">
                    <Button variant="ghost">Education</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/activities">
                    <Button variant="ghost">Activities</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/fitness">
                    <Button variant="ghost">Fitness</Button>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center gap-4">
              <Link href="/contact">
                <Button variant="outline">Contact</Button>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}