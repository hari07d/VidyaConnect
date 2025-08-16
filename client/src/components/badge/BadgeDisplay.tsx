import { motion } from "framer-motion";
import { Badge, Star, Award, Crown, Heart, Flame, Shield, Sparkles } from "lucide-react";
import { type badgeTypes, type devoteeBadges } from "@shared/schema";
import { cn } from "@/lib/utils";

type BadgeType = typeof badgeTypes.$inferSelect;
type DevoteeBadge = typeof devoteeBadges.$inferSelect;

interface BadgeDisplayProps {
  badge: DevoteeBadge & { badgeType?: BadgeType };
  size?: "sm" | "md" | "lg";
  showAnimation?: boolean;
  onClick?: () => void;
  className?: string;
}

const badgeIcons = {
  heart: Heart,
  crown: Crown,
  star: Star,
  flame: Flame,
  shield: Shield,
  sparkles: Sparkles,
  award: Award,
  badge: Badge,
};

const badgeColors = {
  Common: {
    bg: "from-amber-700 to-yellow-600",
    border: "border-amber-600",
    glow: "shadow-amber-500/50",
    text: "text-amber-100"
  },
  Uncommon: {
    bg: "from-slate-400 to-gray-300",
    border: "border-gray-400",
    glow: "shadow-gray-400/50",
    text: "text-gray-800"
  },
  Rare: {
    bg: "from-yellow-400 to-amber-500",
    border: "border-yellow-500",
    glow: "shadow-yellow-400/60",
    text: "text-yellow-900"
  },
  Epic: {
    bg: "from-slate-200 to-white",
    border: "border-slate-300",
    glow: "shadow-slate-300/60",
    text: "text-slate-800"
  },
  Legendary: {
    bg: "from-blue-300 to-cyan-200",
    border: "border-cyan-400",
    glow: "shadow-cyan-300/70",
    text: "text-cyan-900"
  },
  Spiritual: {
    bg: "from-orange-400 to-red-500",
    border: "border-orange-500",
    glow: "shadow-orange-400/70",
    text: "text-orange-100"
  }
};

const sizeConfig = {
  sm: {
    container: "w-12 h-12",
    icon: "w-6 h-6",
    text: "text-xs",
    padding: "p-2"
  },
  md: {
    container: "w-16 h-16",
    icon: "w-8 h-8",
    text: "text-sm",
    padding: "p-3"
  },
  lg: {
    container: "w-20 h-20",
    icon: "w-10 h-10",
    text: "text-base",
    padding: "p-4"
  }
};

export function BadgeDisplay({ 
  badge, 
  size = "md", 
  showAnimation = true, 
  onClick,
  className 
}: BadgeDisplayProps) {
  const badgeType = badge.badgeType;
  
  if (!badgeType) {
    return null;
  }

  const IconComponent = badgeIcons[badgeType.icon as keyof typeof badgeIcons] || Badge;
  const colorScheme = badgeColors[badgeType.rarity as keyof typeof badgeColors] || badgeColors.Common;
  const sizeStyles = sizeConfig[size];

  const earnedDate = badge.earnedDate ? new Date(badge.earnedDate) : new Date();
  const isNewBadge = Date.now() - earnedDate.getTime() < 24 * 60 * 60 * 1000; // 24 hours

  return (
    <motion.div
      initial={showAnimation ? { scale: 0, rotate: -180 } : false}
      animate={{ scale: 1, rotate: 0 }}
      whileHover={{ 
        scale: 1.1, 
        rotate: [0, -5, 5, 0],
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        delay: showAnimation ? Math.random() * 0.5 : 0
      }}
      className={cn(
        "relative cursor-pointer group",
        sizeStyles.container,
        className
      )}
      onClick={onClick}
    >
      {/* Animated glow effect */}
      <motion.div
        className={cn(
          "absolute inset-0 rounded-full bg-gradient-to-br opacity-80",
          colorScheme.bg,
          colorScheme.glow
        )}
        animate={showAnimation ? {
          boxShadow: [
            `0 0 20px ${colorScheme.glow}`,
            `0 0 40px ${colorScheme.glow}`,
            `0 0 20px ${colorScheme.glow}`
          ]
        } : {}}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />

      {/* Badge container */}
      <div className={cn(
        "relative flex items-center justify-center rounded-full border-2 bg-gradient-to-br",
        colorScheme.bg,
        colorScheme.border,
        sizeStyles.container,
        sizeStyles.padding
      )}>
        {/* Main icon */}
        <IconComponent className={cn(
          colorScheme.text,
          sizeStyles.icon
        )} />

        {/* Progress indicator for incomplete badges */}
        {badge.progress && badge.maxProgress && badge.progress < badge.maxProgress && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-white/30"
            style={{
              background: `conic-gradient(from 0deg, rgba(255,255,255,0.8) 0deg, rgba(255,255,255,0.8) ${(badge.progress / badge.maxProgress) * 360}deg, transparent ${(badge.progress / badge.maxProgress) * 360}deg)`
            }}
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        )}

        {/* New badge indicator */}
        {isNewBadge && (
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [1, 0.7, 1]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}

        {/* Sparkle effects for special achievements */}
        {badgeType.rarity === 'Legendary' || badgeType.rarity === 'Spiritual' ? (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  top: `${20 + Math.sin(i * 60 * Math.PI / 180) * 30}%`,
                  left: `${50 + Math.cos(i * 60 * Math.PI / 180) * 30}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut"
                }}
              />
            ))}
          </>
        ) : null}
      </div>

      {/* Tooltip on hover */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
        <div className="bg-black/90 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg">
          <div className="font-semibold">{badgeType.name}</div>
          <div className="text-xs text-gray-300">{badgeType.description}</div>
          {badge.progress && badge.maxProgress && badge.progress < badge.maxProgress && (
            <div className="text-xs text-yellow-300 mt-1">
              Progress: {badge.progress}/{badge.maxProgress}
            </div>
          )}
          <div className="text-xs text-gray-400 mt-1">
            Earned: {earnedDate.toLocaleDateString()}
          </div>
        </div>
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90" />
      </div>
    </motion.div>
  );
}

export default BadgeDisplay;