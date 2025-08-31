import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  Award,
  Star,
  Heart,
  Gift,
  Flame,
  Trophy,
  BarChart3,
  Activity,
  Sparkles
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SpiritualProgressCircle } from "@/components/ui/progress-circle";
import { MilestoneVisualization, type SpiritualMilestone } from "./milestone-visualization";
import type { Devotee } from "@shared/schema";

interface DevoteeProgressTrackerProps {
  devotee: Devotee;
  showAnimations?: boolean;
  compact?: boolean;
}

interface SpiritualStats {
  currentLevel: number;
  totalLevels: number;
  totalPoints: number;
  devotionScore: number;
  knowledgeScore: number;
  serviceScore: number;
  practiceScore: number;
  visitsThisMonth: number;
  sevasCompleted: number;
  donationsCount: number;
  streakDays: number;
}

// Mock data - in real app this would come from API
const mockSpiritualStats: SpiritualStats = {
  currentLevel: 3,
  totalLevels: 10,
  totalPoints: 1250,
  devotionScore: 85,
  knowledgeScore: 70,
  serviceScore: 92,
  practiceScore: 78,
  visitsThisMonth: 8,
  sevasCompleted: 12,
  donationsCount: 5,
  streakDays: 15,
};

const mockMilestones: SpiritualMilestone[] = [
  {
    id: 1,
    title: "First Visit",
    description: "Completed your first temple visit",
    level: 1,
    type: "devotion",
    isUnlocked: true,
    unlockedAt: new Date("2024-01-15"),
  },
  {
    id: 2,
    title: "Regular Devotee",
    description: "Visited temple 10 times",
    level: 1,
    type: "devotion", 
    isUnlocked: true,
    unlockedAt: new Date("2024-02-20"),
  },
  {
    id: 3,
    title: "First Seva",
    description: "Completed your first seva booking",
    level: 2,
    type: "service",
    isUnlocked: true,
    unlockedAt: new Date("2024-02-25"),
  },
  {
    id: 4,
    title: "Generous Heart",
    description: "Made your first donation",
    level: 2,
    type: "service",
    isUnlocked: true,
    unlockedAt: new Date("2024-03-01"),
  },
  {
    id: 5,
    title: "Knowledge Seeker",
    description: "Attended 3 spiritual programs",
    level: 3,
    type: "knowledge",
    isUnlocked: true,
    unlockedAt: new Date("2024-03-15"),
  },
  {
    id: 6,
    title: "Dedicated Practitioner",
    description: "Maintain 30-day visit streak",
    level: 4,
    type: "practice",
    isUnlocked: false,
  },
  {
    id: 7,
    title: "Spiritual Warrior",
    description: "Reach level 5 in all categories",
    level: 5,
    type: "achievement",
    isUnlocked: false,
  },
  {
    id: 8,
    title: "Temple Guardian",
    description: "Complete 50 seva bookings",
    level: 6,
    type: "service",
    isUnlocked: false,
  },
];

export function DevoteeProgressTracker({ 
  devotee, 
  showAnimations = true, 
  compact = false 
}: DevoteeProgressTrackerProps) {
  const [selectedTab, setSelectedTab] = useState("overview");
  const stats = mockSpiritualStats; // In real app, fetch based on devotee ID

  if (compact) {
    return <CompactProgressView devotee={devotee} stats={stats} showAnimations={showAnimations} />;
  }

  return (
    <div className="space-y-6">
      {/* Header with overall progress */}
      <motion.div
        initial={showAnimations ? { opacity: 0, y: 20 } : {}}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold mb-2">Spiritual Journey</h2>
        <p className="text-muted-foreground">Track your path of devotion and growth</p>
      </motion.div>

      {/* Main Progress Circle */}
      <motion.div
        initial={showAnimations ? { opacity: 0, scale: 0.8 } : {}}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex justify-center"
      >
        <SpiritualProgressCircle
          level={stats.currentLevel}
          totalLevels={stats.totalLevels}
          size={160}
        />
      </motion.div>

      {/* Quick Stats Grid */}
      <motion.div
        initial={showAnimations ? { opacity: 0, y: 30 } : {}}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <StatCard
          icon={Calendar}
          label="Visits This Month"
          value={stats.visitsThisMonth}
          color="text-blue-500"
        />
        <StatCard
          icon={Gift}
          label="Sevas Completed"
          value={stats.sevasCompleted}
          color="text-green-500"
        />
        <StatCard
          icon={Heart}
          label="Donations"
          value={stats.donationsCount}
          color="text-red-500"
        />
        <StatCard
          icon={Flame}
          label="Day Streak"
          value={stats.streakDays}
          color="text-orange-500"
        />
      </motion.div>

      {/* Detailed Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="stats">Detailed Stats</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <OverviewTab stats={stats} showAnimations={showAnimations} />
        </TabsContent>

        <TabsContent value="milestones" className="space-y-6">
          <MilestonesTab milestones={mockMilestones} showAnimations={showAnimations} />
        </TabsContent>

        <TabsContent value="stats" className="space-y-6">
          <DetailedStatsTab stats={stats} showAnimations={showAnimations} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CompactProgressView({ devotee, stats, showAnimations }: {
  devotee: Devotee;
  stats: SpiritualStats;
  showAnimations: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-6">
          <SpiritualProgressCircle
            level={stats.currentLevel}
            totalLevels={stats.totalLevels}
            size={80}
          />
          
          <div className="flex-1">
            <h3 className="font-semibold mb-2">Spiritual Progress</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-500" />
                <span>{stats.visitsThisMonth} visits</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-green-500" />
                <span>{stats.sevasCompleted} sevas</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                <span>{stats.donationsCount} donations</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <span>{stats.streakDays} day streak</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatCard({ icon: Icon, label, value, color }: {
  icon: any;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <Card>
      <CardContent className="p-4 text-center">
        <Icon className={`w-6 h-6 mx-auto mb-2 ${color}`} />
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </CardContent>
    </Card>
  );
}

function OverviewTab({ stats, showAnimations }: {
  stats: SpiritualStats;
  showAnimations: boolean;
}) {
  const categories = [
    { name: "Devotion", score: stats.devotionScore, icon: Heart, color: "text-red-500" },
    { name: "Knowledge", score: stats.knowledgeScore, icon: Star, color: "text-blue-500" },
    { name: "Service", score: stats.serviceScore, icon: Gift, color: "text-green-500" },
    { name: "Practice", score: stats.practiceScore, icon: Flame, color: "text-orange-500" },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Spiritual Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={showAnimations ? { opacity: 0, x: -20 } : {}}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="flex items-center gap-3 w-24">
                  <category.icon className={`w-4 h-4 ${category.color}`} />
                  <span className="text-sm font-medium">{category.name}</span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="w-full bg-muted rounded-full h-2">
                      <motion.div
                        className="h-2 rounded-full bg-gradient-to-r from-orange-400 to-orange-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${category.score}%` }}
                        transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
                      />
                    </div>
                    <span className="ml-3 text-sm font-medium w-10 text-right">
                      {category.score}%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Recent Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockMilestones
              .filter(m => m.isUnlocked)
              .slice(-3)
              .map((milestone, index) => (
                <motion.div
                  key={milestone.id}
                  initial={showAnimations ? { opacity: 0, y: 10 } : {}}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{milestone.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {milestone.unlockedAt?.toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="secondary">Level {milestone.level}</Badge>
                </motion.div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MilestonesTab({ milestones, showAnimations }: {
  milestones: SpiritualMilestone[];
  showAnimations: boolean;
}) {
  const [viewMode, setViewMode] = useState<"grid" | "timeline" | "circle">("grid");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Spiritual Milestones</h3>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
          >
            Grid
          </Button>
          <Button
            variant={viewMode === "timeline" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("timeline")}
          >
            Timeline
          </Button>
          <Button
            variant={viewMode === "circle" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("circle")}
          >
            Circle
          </Button>
        </div>
      </div>

      <MilestoneVisualization
        milestones={milestones}
        layout={viewMode}
        showAnimation={showAnimations}
      />
    </div>
  );
}

function DetailedStatsTab({ stats, showAnimations }: {
  stats: SpiritualStats;
  showAnimations: boolean;
}) {
  const detailedStats = [
    { label: "Total Spiritual Points", value: stats.totalPoints, icon: Star },
    { label: "Current Level", value: `${stats.currentLevel}/${stats.totalLevels}`, icon: Award },
    { label: "Visits This Month", value: stats.visitsThisMonth, icon: Calendar },
    { label: "Sevas Completed", value: stats.sevasCompleted, icon: Gift },
    { label: "Donations Made", value: stats.donationsCount, icon: Heart },
    { label: "Current Streak", value: `${stats.streakDays} days`, icon: Flame },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {detailedStats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={showAnimations ? { opacity: 0, scale: 0.9 } : {}}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}