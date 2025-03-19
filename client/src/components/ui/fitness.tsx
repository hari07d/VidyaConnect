
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { 
  Activity, 
  Heart, 
  Calendar, 
  Clock, 
  ArrowRight,
  MoveUp,
  Timer,
  Award
} from "lucide-react";

export interface FitnessWorkout {
  id: string;
  title: string;
  duration: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  calories: number;
  description: string;
  yogaFocus?: boolean;
}

export interface FitnessChallenge {
  id: string;
  title: string;
  duration: string;
  participants: number;
  progress: number;
}

// Sample data
const yogaWorkouts: FitnessWorkout[] = [
  {
    id: "yw1",
    title: "Morning Yoga Flow",
    duration: "20 min",
    level: "beginner",
    calories: 120,
    description: "Start your day with energizing yoga poses to awaken body and mind.",
    yogaFocus: true
  },
  {
    id: "yw2",
    title: "Meditation & Breathing",
    duration: "15 min",
    level: "beginner",
    calories: 80,
    description: "Focus on breath work and mindfulness to reduce stress and improve focus.",
    yogaFocus: true
  },
  {
    id: "yw3",
    title: "Advanced Asanas",
    duration: "45 min",
    level: "advanced",
    calories: 280,
    description: "Challenging yoga poses to improve strength, balance and flexibility.",
    yogaFocus: true
  }
];

const generalWorkouts: FitnessWorkout[] = [
  {
    id: "gw1",
    title: "Full Body HIIT",
    duration: "30 min",
    level: "intermediate",
    calories: 350,
    description: "High intensity interval training to boost metabolism and build strength."
  },
  {
    id: "gw2",
    title: "Cardio Blast",
    duration: "25 min",
    level: "intermediate",
    calories: 300,
    description: "Heart-pumping cardio exercises to improve cardiovascular health."
  }
];

const activeChallenges: FitnessChallenge[] = [
  {
    id: "c1",
    title: "30 Days of Yoga",
    duration: "30 days",
    participants: 156,
    progress: 70
  },
  {
    id: "c2",
    title: "Meditation Marathon",
    duration: "21 days",
    participants: 89,
    progress: 45
  }
];

export function FitnessPrograms() {
  const [activeTab, setActiveTab] = useState("yoga");
  
  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col md:flex-row items-start gap-8">
        <div className="w-full md:w-3/4">
          <div className="flex items-center mb-6">
            <Activity className="h-8 w-8 text-primary mr-3" />
            <h2 className="text-3xl font-bold">Fitness & Wellness</h2>
          </div>
          
          <Tabs defaultValue="yoga" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="yoga" className="flex items-center justify-center">
                <Heart className="mr-2 h-4 w-4" />
                Yoga Practices
              </TabsTrigger>
              <TabsTrigger value="fitness" className="flex items-center justify-center">
                <MoveUp className="mr-2 h-4 w-4" />
                Fitness Workouts
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="yoga" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {yogaWorkouts.map(workout => (
                  <WorkoutCard key={workout.id} workout={workout} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="fitness" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generalWorkouts.map(workout => (
                  <WorkoutCard key={workout.id} workout={workout} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="w-full md:w-1/4 mt-8 md:mt-0">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="h-5 w-5 mr-2 text-primary" />
                Active Challenges
              </CardTitle>
              <CardDescription>Join our community challenges</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {activeChallenges.map(challenge => (
                  <div key={challenge.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">{challenge.title}</h4>
                      <span className="text-sm text-muted-foreground">{challenge.duration}</span>
                    </div>
                    <Progress value={challenge.progress} className="h-2" />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{challenge.participants} participants</span>
                      <span>{challenge.progress}% complete</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Challenges
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

function WorkoutCard({ workout }: { workout: FitnessWorkout }) {
  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{workout.title}</CardTitle>
          {workout.yogaFocus && (
            <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
              Yoga
            </span>
          )}
        </div>
        <CardDescription>{workout.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-3 mt-2">
          <div className="flex items-center text-sm">
            <Clock className="mr-1 h-4 w-4 text-muted-foreground" />
            {workout.duration}
          </div>
          <div className="flex items-center text-sm">
            <Timer className="mr-1 h-4 w-4 text-muted-foreground" />
            {workout.calories} cal
          </div>
          <div className="flex items-center text-sm">
            <Activity className="mr-1 h-4 w-4 text-muted-foreground" />
            {workout.level}
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-2">
        <Button className="w-full">
          Start Workout
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
