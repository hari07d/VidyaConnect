import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressCircleProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  className?: string;
  children?: React.ReactNode;
  color?: string;
  animated?: boolean;
}

export function ProgressCircle({
  progress,
  size = 120,
  strokeWidth = 8,
  className,
  children,
  color = "hsl(var(--primary))",
  animated = true,
}: ProgressCircleProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (animatedProgress / 100) * circumference;

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => setAnimatedProgress(progress), 200);
      return () => clearTimeout(timer);
    } else {
      setAnimatedProgress(progress);
    }
  }, [progress, animated]);

  return (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          fill="none"
          opacity={0.2}
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{
            duration: animated ? 1.5 : 0,
            ease: "easeInOut",
          }}
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center">
        {children || (
          <span className="text-lg font-semibold">
            {Math.round(animatedProgress)}%
          </span>
        )}
      </div>
    </div>
  );
}

interface SpiritualProgressCircleProps {
  level: number;
  totalLevels: number;
  size?: number;
  showPercentage?: boolean;
}

export function SpiritualProgressCircle({
  level,
  totalLevels,
  size = 120,
  showPercentage = true,
}: SpiritualProgressCircleProps) {
  const progress = (level / totalLevels) * 100;
  
  const getColorByLevel = (currentLevel: number) => {
    if (currentLevel <= 2) return "#f97316"; // Orange
    if (currentLevel <= 4) return "#eab308"; // Yellow  
    if (currentLevel <= 6) return "#22c55e"; // Green
    if (currentLevel <= 8) return "#3b82f6"; // Blue
    return "#a855f7"; // Purple for highest levels
  };

  return (
    <ProgressCircle
      progress={progress}
      size={size}
      color={getColorByLevel(level)}
      className="drop-shadow-lg"
    >
      <div className="text-center">
        <div className="text-lg font-bold text-foreground">
          Level {level}
        </div>
        {showPercentage && (
          <div className="text-xs text-muted-foreground">
            {Math.round(progress)}%
          </div>
        )}
      </div>
    </ProgressCircle>
  );
}