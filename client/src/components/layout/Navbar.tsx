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
    <header className="sticky top-0 z-50 w-full">
      <div className="w-full border-b overflow-hidden">
        <div 
          className="w-full h-[120px] relative transition-transform duration-300 ease-out"
          style={{
            transform: `translateY(${Math.min(scrollY * 0.2, 30)}px)`,
          }}
        >
          <img 
            src="../../../attached_assets/Screenshot (292).png" 
            alt="Temple Banner"
            className="w-full h-[160px] object-cover absolute top-[-20px]"
          />
        </div>
      </div>
    </header>
  );
}