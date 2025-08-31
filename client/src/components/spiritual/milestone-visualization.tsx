import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, 
  Crown, 
  Heart, 
  Flower2, 
  Sun, 
  Moon, 
  Sparkles, 
  Award,
  Trophy,
  Gift,
  Zap,
  Flame
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface SpiritualMilestone {
  id: number;
  title: string;
  description: string;
  level: number;
  type: "devotion" | "knowledge" | "service" | "practice" | "achievement";
  isUnlocked: boolean;
  unlockedAt?: Date;
  icon?: string;
}

const milestoneIcons = {
  devotion: Heart,
  knowledge: Star,
  service: Gift,
  practice: Flame,
  achievement: Trophy,
};

const milestoneColors = {
  devotion: "text-red-500",
  knowledge: "text-blue-500", 
  service: "text-green-500",
  practice: "text-orange-500",
  achievement: "text-purple-500",
};

interface MilestoneVisualizationProps {
  milestones: SpiritualMilestone[];
  layout?: "grid" | "timeline" | "circle";
  showAnimation?: boolean;
  className?: string;
}

export function MilestoneVisualization({
  milestones,
  layout = "grid",
  showAnimation = true,
  className,
}: MilestoneVisualizationProps) {
  if (layout === "timeline") {
    return <TimelineMilestones milestones={milestones} showAnimation={showAnimation} className={className} />;
  }
  
  if (layout === "circle") {
    return <CircleMilestones milestones={milestones} showAnimation={showAnimation} className={className} />;
  }

  return <GridMilestones milestones={milestones} showAnimation={showAnimation} className={className} />;
}

function GridMilestones({ milestones, showAnimation, className }: {
  milestones: SpiritualMilestone[];
  showAnimation: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", className)}>
      <AnimatePresence>
        {milestones.map((milestone, index) => {
          const IconComponent = milestoneIcons[milestone.type];
          const colorClass = milestoneColors[milestone.type];
          
          return (
            <motion.div
              key={milestone.id}
              initial={showAnimation ? { opacity: 0, scale: 0.8, y: 20 } : {}}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: showAnimation ? index * 0.1 : 0,
                type: "spring",
                stiffness: 100 
              }}
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <Card className={cn(
                "transition-all duration-300 cursor-pointer",
                milestone.isUnlocked 
                  ? "bg-gradient-to-br from-background to-muted border-primary/20 shadow-lg" 
                  : "bg-muted/50 border-muted opacity-60"
              )}>
                <CardContent className="p-4 text-center">
                  <div className="relative mb-3">
                    <div className={cn(
                      "w-12 h-12 mx-auto rounded-full flex items-center justify-center",
                      milestone.isUnlocked 
                        ? "bg-primary/10 border-2 border-primary/20" 
                        : "bg-muted border-2 border-muted-foreground/20"
                    )}>
                      <IconComponent 
                        className={cn(
                          "w-6 h-6",
                          milestone.isUnlocked ? colorClass : "text-muted-foreground"
                        )} 
                      />
                    </div>
                    {milestone.isUnlocked && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="absolute -top-1 -right-1"
                      >
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-white" />
                        </div>
                      </motion.div>
                    )}
                  </div>
                  
                  <h4 className="font-semibold text-sm mb-1 line-clamp-1">
                    {milestone.title}
                  </h4>
                  
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {milestone.description}
                  </p>
                  
                  <Badge 
                    variant={milestone.isUnlocked ? "default" : "secondary"}
                    className="text-xs"
                  >
                    Level {milestone.level}
                  </Badge>
                  
                  {milestone.isUnlocked && milestone.unlockedAt && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Achieved: {new Date(milestone.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function TimelineMilestones({ milestones, showAnimation, className }: {
  milestones: SpiritualMilestone[];
  showAnimation: boolean;
  className?: string;
}) {
  const sortedMilestones = [...milestones].sort((a, b) => a.level - b.level);
  
  return (
    <div className={cn("relative", className)}>
      {/* Timeline line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
      
      <div className="space-y-6">
        {sortedMilestones.map((milestone, index) => {
          const IconComponent = milestoneIcons[milestone.type];
          const colorClass = milestoneColors[milestone.type];
          
          return (
            <motion.div
              key={milestone.id}
              initial={showAnimation ? { opacity: 0, x: -20 } : {}}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: showAnimation ? index * 0.2 : 0 
              }}
              className="relative flex items-start"
            >
              {/* Timeline dot */}
              <div className={cn(
                "relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 border-background",
                milestone.isUnlocked 
                  ? "bg-primary shadow-lg" 
                  : "bg-muted border-muted-foreground/20"
              )}>
                <IconComponent 
                  className={cn(
                    "w-5 h-5",
                    milestone.isUnlocked ? "text-primary-foreground" : "text-muted-foreground"
                  )} 
                />
              </div>
              
              {/* Content */}
              <div className="ml-6 flex-1">
                <Card className={cn(
                  milestone.isUnlocked 
                    ? "border-primary/20 shadow-sm" 
                    : "border-muted opacity-60"
                )}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">{milestone.title}</h4>
                      <Badge variant={milestone.isUnlocked ? "default" : "secondary"}>
                        Level {milestone.level}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      {milestone.description}
                    </p>
                    
                    {milestone.isUnlocked && milestone.unlockedAt && (
                      <p className="text-xs text-muted-foreground">
                        Achieved: {new Date(milestone.unlockedAt).toLocaleDateString()}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function CircleMilestones({ milestones, showAnimation, className }: {
  milestones: SpiritualMilestone[];
  showAnimation: boolean;
  className?: string;
}) {
  const radius = 120;
  const center = 140;
  const totalMilestones = milestones.length;
  
  return (
    <div className={cn("relative mx-auto", className)} style={{ width: center * 2, height: center * 2 }}>
      {/* Center circle */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
          <Crown className="w-8 h-8 text-primary" />
        </div>
      </div>
      
      {/* Milestone circles */}
      {milestones.map((milestone, index) => {
        const angle = (index / totalMilestones) * 2 * Math.PI - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        
        const IconComponent = milestoneIcons[milestone.type];
        const colorClass = milestoneColors[milestone.type];
        
        return (
          <motion.div
            key={milestone.id}
            initial={showAnimation ? { opacity: 0, scale: 0 } : {}}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: showAnimation ? index * 0.1 : 0,
              type: "spring" 
            }}
            className="absolute"
            style={{
              left: x - 24,
              top: y - 24,
            }}
          >
            <div className={cn(
              "w-12 h-12 rounded-full border-4 border-background flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110",
              milestone.isUnlocked 
                ? "bg-primary shadow-lg" 
                : "bg-muted border-muted-foreground/20"
            )}>
              <IconComponent 
                className={cn(
                  "w-6 h-6",
                  milestone.isUnlocked ? "text-primary-foreground" : "text-muted-foreground"
                )} 
              />
            </div>
            
            {milestone.isUnlocked && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="absolute -top-1 -right-1"
              >
                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <Sparkles className="w-2 h-2 text-white" />
                </div>
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}