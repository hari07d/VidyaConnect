import { Link } from "wouter";
import { Separator } from "@/components/ui/separator";
import { MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted/50 py-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/temple">Temple</Link></li>
              <li><Link href="/education">Education</Link></li>
              <li><Link href="/activities">Activities</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <address className="not-italic">
              <p>Poornaprajna Vidyapeetha</p>
              <p>Dr.Sri Vishwesha Theertha Swamiji Road</p>
              <p>Vidyapeetha Circle</p>
              <p>Katriguppa</p>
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
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <p>Follow us on social media for updates and events.</p>
          </div>
        </div>
        <Separator className="my-8" />
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Poornaprajna Vidyapeetha. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
