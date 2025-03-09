import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div 
        className="relative w-full h-[120px] bg-gradient-to-r from-purple-900/90 to-purple-800/90"
        style={{
          backgroundImage: "url('../../../attached_assets/Screenshot (290).png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-purple-800/60"></div>
        <div className="container mx-auto h-full relative">
          <div className="flex justify-between items-center h-full px-4">
            <div className="text-white font-medium">Namaskaram Pilgrim</div>
            <div className="text-white font-semibold">Om Namo Venkatesaya 🕉</div>
          </div>
        </div>
      </div>
    </header>
  );
}