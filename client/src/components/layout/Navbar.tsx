import { Link } from "wouter";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b">
      <div className="w-full h-[120px] overflow-hidden relative">
        <div 
          className="absolute inset-0 w-full h-[160px] transition-transform duration-300 ease-out"
          style={{
            transform: `translateY(${Math.min(0, scrollY * 0.2)}px)`
          }}
        >
          <img 
            src="../../../attached_assets/Screenshot (292).png" 
            alt="Temple Banner"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}