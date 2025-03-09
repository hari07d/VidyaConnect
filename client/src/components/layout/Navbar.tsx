import { Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Settings, Shield } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { href: "/temple", label: "Temple" },
    { href: "/education", label: "Education" },
    { href: "/activities", label: "Activities" },
    { href: "/preferences", label: "Preferences", icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/">
          <a className="text-xl font-bold text-primary mr-4">
            Poornaprajna Vidyapeetha
          </a>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex ml-auto">
          <NavigationMenuList>
            {menuItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                <Link href={item.href}>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    {item.icon && <span className="mr-2">{item.icon}</span>}
                    {item.label}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem>
              <Link href="/contact">
                <Button variant="secondary">Contact Us</Button>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/admin">
                <Button variant="outline" className="ml-2">
                  <Shield className="h-4 w-4 mr-2" />
                  Admin Portal
                </Button>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile Navigation */}
        <div className="md:hidden ml-auto">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80%] sm:w-[350px]">
              <nav className="flex flex-col gap-4">
                {menuItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <a
                      className="flex items-center px-2 py-3 text-lg hover:bg-accent rounded-md"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.icon && <span className="mr-2">{item.icon}</span>}
                      {item.label}
                    </a>
                  </Link>
                ))}
                <Link href="/contact">
                  <Button
                    className="w-full mt-2"
                    onClick={() => setIsOpen(false)}
                  >
                    Contact Us
                  </Button>
                </Link>
                <Link href="/admin">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setIsOpen(false)}
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Admin Portal
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}