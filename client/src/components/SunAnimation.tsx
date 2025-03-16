import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Sun } from "lucide-react";

export default function SunAnimation() {
  const [sunPosition, setSunPosition] = useState({ x: 0, y: 0, scale: 1, rotate: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const updateSunPosition = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const totalMinutes = hours * 60 + minutes;

      // Calculate sun position based on time
      // Consider 6 AM (360 minutes) as sunrise and 6 PM (1080 minutes) as sunset
      const sunriseMinute = 360;
      const sunsetMinute = 1080;
      const dayMinutes = sunsetMinute - sunriseMinute;
      
      // Only show sun between sunrise and sunset
      if (totalMinutes < sunriseMinute || totalMinutes > sunsetMinute) {
        setIsVisible(false);
        return;
      }
      
      setIsVisible(true);
      
      // Calculate position along arc
      const progress = (totalMinutes - sunriseMinute) / dayMinutes;
      const angle = progress * Math.PI;
      
      // Create arc movement
      const x = Math.sin(angle) * 50; // 50 is the radius
      const y = -Math.cos(angle) * 50 + 50; // Offset to keep sun above horizon
      const scale = 1 + Math.sin(angle) * 0.3; // Sun appears larger at noon
      
      setSunPosition({
        x,
        y,
        scale,
        rotate: progress * 360 // Full rotation during the day
      });
    };

    updateSunPosition();
    const interval = setInterval(updateSunPosition, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="absolute right-4 top-0 z-10"
      animate={{
        x: sunPosition.x,
        y: sunPosition.y,
        scale: sunPosition.scale,
        rotate: sunPosition.rotate
      }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20
      }}
    >
      <Sun 
        className="h-6 w-6 text-yellow-400 drop-shadow-lg"
        style={{
          filter: `brightness(${1 + sunPosition.y/100})` // Brighter at noon
        }}
      />
    </motion.div>
  );
}
