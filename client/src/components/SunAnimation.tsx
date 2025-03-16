import { motion } from "framer-motion";
import { useEffect, useState } from "react";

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

      // Create arc movement with larger radius
      const x = Math.sin(angle) * 150; // Increased radius for wider arc
      const y = -Math.cos(angle) * 100 + 100; // Adjusted height and offset
      const scale = 1 + Math.sin(angle) * 0.5; // Scale variation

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
      className="absolute left-1/2 transform -translate-x-1/2 z-10"
      animate={{
        x: sunPosition.x,
        y: sunPosition.y,
        scale: sunPosition.scale,
        rotate: sunPosition.rotate
      }}
      transition={{
        type: "spring",
        stiffness: 50,
        damping: 20
      }}
    >
      <div className="relative">
        {/* Decorative rays */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute inset-0"
            style={{
              transform: `rotate(${i * 30}deg)`,
              transformOrigin: 'center'
            }}
          >
            <div 
              className="absolute top-1/2 left-1/2 w-1 h-6 bg-yellow-300 -translate-x-1/2 -translate-y-1/2"
              style={{
                filter: 'blur(1px)',
                opacity: 0.6
              }}
            />
          </div>
        ))}
        {/* Main sun disc */}
        <div 
          className="h-12 w-12 rounded-full bg-yellow-300"
          style={{
            boxShadow: '0 0 30px rgba(253, 224, 71, 0.7), 0 0 60px rgba(253, 224, 71, 0.4)',
            filter: 'drop-shadow(0 0 15px rgba(253, 224, 71, 0.5))'
          }}
        />
      </div>
    </motion.div>
  );
}