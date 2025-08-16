import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Plus, Settings, Award } from "lucide-react";
import { BadgeDisplay } from "./BadgeDisplay";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface BadgeCollectionProps {
  devoteeId: number;
  showAdminControls?: boolean;
  className?: string;
}

export function BadgeCollection({ 
  devoteeId, 
  showAdminControls = false, 
  className 
}: BadgeCollectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // For demo purposes, create sample badge data
  const sampleBadges = [
    {
      id: 1,
      devoteeId,
      badgeTypeId: 1,
      earnedDate: new Date('2024-01-15'),
      badgeType: {
        id: 1,
        name: 'First Devotion',
        description: 'Completed your first spiritual activity',
        category: 'Spiritual',
        icon: 'heart',
        color: '#ff6b35',
        rarity: 'Common',
        animationType: 'bounce',
        pointsValue: 10
      }
    },
    {
      id: 2,
      devoteeId,
      badgeTypeId: 2,
      earnedDate: new Date('2024-02-01'),
      badgeType: {
        id: 2,
        name: 'Weekly Warrior',
        description: 'Completed 7 consecutive days of spiritual practice',
        category: 'Spiritual',
        icon: 'flame',
        color: '#ff8500',
        rarity: 'Uncommon',
        animationType: 'pulse',
        pointsValue: 25
      }
    },
    {
      id: 3,
      devoteeId,
      badgeTypeId: 3,
      earnedDate: new Date('2024-03-15'),
      badgeType: {
        id: 3,
        name: 'Prayer Master',
        description: 'Completed 100 prayers',
        category: 'Devotion',
        icon: 'star',
        color: '#ffd700',
        rarity: 'Rare',
        animationType: 'glow',
        pointsValue: 50
      }
    },
    {
      id: 4,
      devoteeId,
      badgeTypeId: 4,
      earnedDate: new Date('2024-04-10'),
      badgeType: {
        id: 4,
        name: 'Divine Connection',
        description: 'Maintained 30-day spiritual streak',
        category: 'Spiritual',
        icon: 'sparkles',
        color: '#9d4edd',
        rarity: 'Spiritual',
        animationType: 'divine',
        pointsValue: 300
      }
    }
  ];

  const sampleProgress = [
    {
      devoteeId,
      badgeTypeId: 5,
      currentProgress: 3,
      targetProgress: 5,
      badgeType: {
        name: 'Temple Guardian',
        description: 'Donate to 5 temple projects'
      }
    }
  ];

  // Use sample data for demo
  const badges = sampleBadges;
  const progress = sampleProgress;
  const badgeTypes = [];
  
  const isLoading = false;

  // Group badges by category
  const badgeCategories = badges.reduce((acc: Record<string, any[]>, badge: any) => {
    const category = badge.badgeType?.category || 'Other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(badge);
    return acc;
  }, {});

  // Sort categories with 'Spiritual' first
  const sortedCategories = Object.keys(badgeCategories).sort((a, b) => {
    if (a === 'Spiritual') return -1;
    if (b === 'Spiritual') return 1;
    return a.localeCompare(b);
  });

  const handleBadgeClick = (badge: any) => {
    // TODO: Show badge details modal
    console.log('Badge clicked:', badge);
  };

  if (isLoading) {
    return (
      <Card className={cn("w-full", className)}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Spiritual Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-orange-500" />
            Spiritual Achievements
            <span className="text-sm font-normal text-muted-foreground">
              ({badges.length} earned)
            </span>
          </CardTitle>
          {showAdminControls && (
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Award Badge
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-1" />
                Manage
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {badges.length === 0 ? (
          <div className="text-center py-8">
            <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">No badges earned yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Start your spiritual journey to earn achievement badges
            </p>
          </div>
        ) : (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All ({badges.length})</TabsTrigger>
              {sortedCategories.slice(0, 3).map(category => (
                <TabsTrigger key={category} value={category}>
                  {category} ({badgeCategories[category].length})
                </TabsTrigger>
              ))}
            </TabsList>
            
            <TabsContent value="all" className="mt-6">
              <motion.div 
                className="grid grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {badges.map((badge: any, index: number) => (
                  <motion.div
                    key={badge.id}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 260,
                      damping: 20
                    }}
                  >
                    <BadgeDisplay
                      badge={badge}
                      size="md"
                      showAnimation={true}
                      onClick={() => handleBadgeClick(badge)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            {sortedCategories.map(category => (
              <TabsContent key={category} value={category} className="mt-6">
                <motion.div 
                  className="grid grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {badgeCategories[category].map((badge: any, index: number) => (
                    <motion.div
                      key={badge.id}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 260,
                        damping: 20
                      }}
                    >
                      <BadgeDisplay
                        badge={badge}
                        size="md"
                        showAnimation={true}
                        onClick={() => handleBadgeClick(badge)}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        )}

        {/* Progress Section */}
        {progress.length > 0 && (
          <div className="mt-8 pt-6 border-t">
            <h4 className="font-semibold mb-4 text-sm text-muted-foreground uppercase tracking-wider">
              In Progress
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {progress.map((item: any) => (
                <motion.div
                  key={`${item.devoteeId}-${item.badgeTypeId}`}
                  className="bg-muted/50 rounded-lg p-4 border"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">Badge Progress</span>
                    <span className="text-xs text-muted-foreground">
                      {Math.round((item.currentProgress / item.targetProgress) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-orange-400 to-red-500 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ 
                        width: `${(item.currentProgress / item.targetProgress) * 100}%` 
                      }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    {item.currentProgress} / {item.targetProgress}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default BadgeCollection;