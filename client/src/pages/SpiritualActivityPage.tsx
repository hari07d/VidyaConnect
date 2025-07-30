import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Plus, Book, Award, Star, BarChart2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import TranslatedText from "@/components/TranslatedText";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Temporarily hardcoded devotee ID for demonstration purposes
// In a real implementation, this would come from the auth context
const DEVOTEE_ID = 1;

type ActivityType = {
  id: number;
  name: string;
  description: string;
  category: string;
  pointsPerUnit: number;
  unitType: string;
  icon: string;
  isActive: boolean;
};

type SpiritualActivity = {
  id: number;
  devoteeId: number;
  activityTypeId: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string | null;
  targetValue: number;
  currentValue: number;
  completionPercentage: number;
  frequency: string;
  status: string;
  pointsEarned: number;
  milestones: any | null;
  notes: string | null;
  reminderEnabled: boolean;
  reminderTime: string | null;
};

type ActivityLog = {
  id: number;
  activityId: number;
  devoteeId: number;
  date: string;
  value: number;
  notes: string | null;
  pointsEarned: number;
};

type Milestone = {
  id: number;
  devoteeId: number;
  title: string;
  description: string;
  category: string;
  pointsAwarded: number;
  date: string;
  relatedActivityId: number | null;
  iconClass: string;
};

type Achievement = {
  id: number;
  devoteeId: number;
  title: string;
  description: string;
  category: string;
  pointsAwarded: number;
  awardedDate: string;
  badge: string;
  level: string;
  isPublic: boolean;
};

type DevoteeLevel = {
  id: number;
  level: number;
  title: string;
  description: string;
  pointsRequired: number;
  benefits: string | null;
  iconClass: string;
};

const ActivityCard = ({ activity, activityType }: { activity: SpiritualActivity, activityType?: ActivityType }) => {
  const { toast } = useToast();
  const [logValue, setLogValue] = useState<number>(1);
  
  const logProgressMutation = async () => {
    try {
      const response = await fetch('/api/spiritual/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activityId: activity.id,
          devoteeId: activity.devoteeId,
          date: new Date().toISOString().split('T')[0],
          value: logValue,
          pointsEarned: (activityType?.pointsPerUnit || 0) * logValue
        })
      });
      
      if (!response.ok) throw new Error('Failed to log progress');
      
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['/api/spiritual/activities/devotee', DEVOTEE_ID] });
      queryClient.invalidateQueries({ queryKey: ['/api/spiritual/logs/devotee', DEVOTEE_ID] });
      
      toast({
        title: "Progress Logged!",
        description: `Added ${logValue} ${activityType?.unitType || 'units'} to your activity.`,
      });
      
      setLogValue(1);
    } catch (error) {
      toast({
        title: "Failed to log progress",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive"
      });
    }
  };
  
  const getIconComponent = () => {
    switch (activityType?.icon || activity.title.toLowerCase().includes('read') ? 'book' : 'star') {
      case 'book':
      case 'book-open':
        return <Book className="h-8 w-8 text-primary" />;
      case 'award':
        return <Award className="h-8 w-8 text-primary" />;
      default:
        return <Star className="h-8 w-8 text-primary" />;
    }
  };
  
  return (
    <Card className="mb-4">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            {getIconComponent()}
            <div>
              <CardTitle>{activity.title}</CardTitle>
              <CardDescription>{activityType?.category || 'Spiritual Practice'}</CardDescription>
            </div>
          </div>
          <Badge variant={activity.status === 'active' ? 'default' : 'secondary'}>
            {activity.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm mb-2">{activity.description}</p>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Progress</span>
            <span>{activity.currentValue} / {activity.targetValue} {activityType?.unitType || 'units'}</span>
          </div>
          <Progress value={activity.completionPercentage} className="h-2" />
        </div>
        <div className="mt-3">
          <p className="text-sm text-muted-foreground">Points earned: {activity.pointsEarned}</p>
        </div>
      </CardContent>
      <CardFooter className="pt-1 flex justify-between">
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setLogValue(prev => Math.max(1, prev - 1))}
          >
            -
          </Button>
          <span className="w-8 text-center">{logValue}</span>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setLogValue(prev => prev + 1)}
          >
            +
          </Button>
        </div>
        <Button size="sm" onClick={logProgressMutation}>
          Log Progress
        </Button>
      </CardFooter>
    </Card>
  );
};

const AchievementCard = ({ achievement }: { achievement: Achievement }) => {
  const getBadgeColor = () => {
    switch (achievement.level) {
      case 'gold':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'silver':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'bronze':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      default:
        return 'bg-indigo-100 text-indigo-800 border-indigo-300';
    }
  };
  
  return (
    <Card className={`mb-4 border-2 ${getBadgeColor()}`}>
      <CardHeader className="pb-2">
        <div className="flex items-center space-x-2">
          <Award className="h-6 w-6 text-primary" />
          <CardTitle className="text-md">{achievement.title}</CardTitle>
        </div>
        <CardDescription>{achievement.category}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm mb-2">{achievement.description}</p>
        <div className="flex justify-between text-sm">
          <span>Date Awarded: {new Date(achievement.awardedDate).toLocaleDateString()}</span>
          <span>{achievement.pointsAwarded} points</span>
        </div>
      </CardContent>
    </Card>
  );
};

const SpiritualActivityPage = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("activities");
  
  // Query activity types
  const { 
    data: activityTypes, 
    isLoading: loadingTypes 
  } = useQuery({
    queryKey: ['/api/spiritual/activity-types'],
    enabled: true,
  });
  
  // Query devotee's activities
  const { 
    data: activities, 
    isLoading: loadingActivities 
  } = useQuery({
    queryKey: ['/api/spiritual/activities/devotee', DEVOTEE_ID],
    enabled: true,
  });
  
  // Query devotee's activity logs
  const { 
    data: activityLogs, 
    isLoading: loadingLogs 
  } = useQuery({
    queryKey: ['/api/spiritual/logs/devotee', DEVOTEE_ID],
    enabled: true,
  });
  
  // Query devotee's milestones
  const { 
    data: milestones, 
    isLoading: loadingMilestones 
  } = useQuery({
    queryKey: ['/api/spiritual/milestones/devotee', DEVOTEE_ID],
    enabled: true,
  });
  
  // Query devotee's achievements
  const { 
    data: achievements, 
    isLoading: loadingAchievements 
  } = useQuery({
    queryKey: ['/api/spiritual/achievements/devotee', DEVOTEE_ID],
    enabled: true,
  });
  
  // Query devotee levels
  const { 
    data: devoteeLevels, 
    isLoading: loadingLevels 
  } = useQuery({
    queryKey: ['/api/spiritual/levels'],
    enabled: true,
  });
  
  // Calculate total points earned across all activities
  const totalPoints = activities?.reduce((sum, activity) => sum + activity.pointsEarned, 0) || 0;
  
  // Find the current devotee level based on total points
  const currentLevel = devoteeLevels?.find(level => level.pointsRequired <= totalPoints && 
    (!devoteeLevels.find(l => l.pointsRequired > level.pointsRequired && l.pointsRequired <= totalPoints)));
  
  // Find the next level
  const nextLevel = devoteeLevels?.find(level => level.pointsRequired > totalPoints);
  
  // Calculate progress to next level
  const calculateLevelProgress = () => {
    if (!currentLevel || !nextLevel) return 0;
    const currentLevelPoints = currentLevel.pointsRequired;
    const pointsToNextLevel = nextLevel.pointsRequired - currentLevelPoints;
    const progressPoints = totalPoints - currentLevelPoints;
    return Math.min(100, Math.round((progressPoints / pointsToNextLevel) * 100));
  };
  
  const startNewActivity = () => {
    // This would open a modal or navigate to a new activity creation page
    // For now, just show a toast
    toast({
      title: "Coming Soon",
      description: "Activity creation will be available soon!",
    });
  };
  
  const isLoading = loadingTypes || loadingActivities || loadingLogs || 
                    loadingMilestones || loadingAchievements || loadingLevels;
  
  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            <TranslatedText text="Spiritual Journey Tracker" />
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            <TranslatedText text="Track your spiritual activities and progress" />
          </p>
        </div>
        <Button onClick={startNewActivity} className="mt-4 md:mt-0">
          <Plus className="mr-2 h-4 w-4" /> <TranslatedText text="New Activity" />
        </Button>
      </div>
      
      {currentLevel && (
        <Card className="mb-6 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Avatar className="h-14 w-14 border-2 border-primary">
                  <AvatarImage src="/attached_assets/balaji-chakra.jpg" />
                  <AvatarFallback>OM</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>
                    <TranslatedText text="Level {level}: {title}" 
                      params={{ level: currentLevel.level.toString(), title: currentLevel.title }} 
                    />
                  </CardTitle>
                  <CardDescription>{currentLevel.description}</CardDescription>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">{totalPoints}</div>
                <div className="text-sm text-muted-foreground">
                  <TranslatedText text="Total Points" />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {nextLevel && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>
                    <TranslatedText text="Progress to Level {level}" 
                      params={{ level: nextLevel.level.toString() }} 
                    />
                  </span>
                  <span>
                    {totalPoints - currentLevel.pointsRequired} / {nextLevel.pointsRequired - currentLevel.pointsRequired}
                  </span>
                </div>
                <Progress value={calculateLevelProgress()} className="h-2" />
              </div>
            )}
            {currentLevel.benefits && (
              <div className="mt-4 text-sm">
                <div className="font-medium">
                  <TranslatedText text="Benefits:" />
                </div>
                <p>{currentLevel.benefits}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="activities">
            <Star className="mr-2 h-4 w-4" /> <TranslatedText text="Activities" />
          </TabsTrigger>
          <TabsTrigger value="achievements">
            <Award className="mr-2 h-4 w-4" /> <TranslatedText text="Achievements" />
          </TabsTrigger>
          <TabsTrigger value="stats">
            <BarChart2 className="mr-2 h-4 w-4" /> <TranslatedText text="Statistics" />
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="activities" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activities?.length > 0 ? (
              activities.map(activity => (
                <ActivityCard 
                  key={activity.id} 
                  activity={activity} 
                  activityType={activityTypes?.find(type => type.id === activity.activityTypeId)}
                />
              ))
            ) : (
              <div className="col-span-2 text-center py-10">
                <p className="text-muted-foreground">
                  <TranslatedText text="No activities found. Start a new spiritual activity to begin tracking your journey." />
                </p>
                <Button onClick={startNewActivity} className="mt-4">
                  <Plus className="mr-2 h-4 w-4" /> <TranslatedText text="Start Activity" />
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="achievements" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements?.length > 0 ? (
              achievements.map(achievement => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))
            ) : (
              <div className="col-span-2 text-center py-10">
                <p className="text-muted-foreground">
                  <TranslatedText text="No achievements yet. Complete activities to earn achievements and badges." />
                </p>
                <Button variant="secondary" onClick={() => setActiveTab("activities")} className="mt-4">
                  <TranslatedText text="View Activities" />
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="stats" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle><TranslatedText text="Activity Summary" /></CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span><TranslatedText text="Total Activities" /></span>
                    <span className="font-bold">{activities?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span><TranslatedText text="Completed Activities" /></span>
                    <span className="font-bold">
                      {activities?.filter(a => a.completionPercentage === 100).length || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span><TranslatedText text="Total Points Earned" /></span>
                    <span className="font-bold">{totalPoints}</span>
                  </div>
                  <div className="flex justify-between">
                    <span><TranslatedText text="Recent Log Entries" /></span>
                    <span className="font-bold">{activityLogs?.length || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle><TranslatedText text="Achievement Stats" /></CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span><TranslatedText text="Total Achievements" /></span>
                    <span className="font-bold">{achievements?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span><TranslatedText text="Total Milestones" /></span>
                    <span className="font-bold">{milestones?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span><TranslatedText text="Current Level" /></span>
                    <span className="font-bold">{currentLevel?.title || 'Beginner'}</span>
                  </div>
                  {nextLevel && (
                    <div className="flex justify-between">
                      <span><TranslatedText text="Next Level" /></span>
                      <span className="font-bold">{nextLevel.title}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle><TranslatedText text="Recent Activity Log" /></CardTitle>
              </CardHeader>
              <CardContent>
                {activityLogs && activityLogs.length > 0 ? (
                  <div className="space-y-4">
                    {activityLogs.slice(0, 5).map(log => {
                      const activity = activities?.find(a => a.id === log.activityId);
                      return (
                        <div key={log.id} className="flex justify-between items-center p-2 bg-muted/50 rounded-md">
                          <div>
                            <div className="font-medium">{activity?.title || 'Activity'}</div>
                            <div className="text-sm text-muted-foreground">
                              {new Date(log.date).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="text-right">
                            <div>
                              <span className="font-bold">{log.value}</span> units
                            </div>
                            <div className="text-sm text-primary">
                              +{log.pointsEarned} points
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-4">
                    <TranslatedText text="No activity logs yet." />
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SpiritualActivityPage;