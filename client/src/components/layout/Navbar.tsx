import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Temple Banner */}
      <div className="w-full">
        <img 
          src="../../../attached_assets/Screenshot (290).png" 
          alt="Temple Banner"
          className="w-full h-[120px] object-cover"
        />
      </div>
    </header>
  );
}