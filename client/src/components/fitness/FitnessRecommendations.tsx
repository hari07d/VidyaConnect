import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { FitnessProgram, FitnessRecommendation } from "@shared/schema";

export default function FitnessRecommendations({ userId }: { userId: string }) {
  const { data: recommendations = [], isLoading: isLoadingRecommendations } = useQuery<FitnessRecommendation[]>({
    queryKey: [`/api/fitness/recommendations/${userId}`],
  });

  const { data: programs = [], isLoading: isLoadingPrograms } = useQuery<FitnessProgram[]>({
    queryKey: ["/api/fitness/programs"],
  });

  if (isLoadingRecommendations || isLoadingPrograms) {
    return <div>Loading recommendations...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Your Personalized Programs</h2>
        <p className="text-muted-foreground">
          Based on your preferences and goals
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {recommendations.map((recommendation) => {
          const program = programs.find((p) => p.id === recommendation.programId);
          if (!program) return null;

          return (
            <Card key={recommendation.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{program.name}</CardTitle>
                    <CardDescription>{program.category}</CardDescription>
                  </div>
                  <Badge variant={program.difficulty === "beginner" ? "secondary" : "default"}>
                    {program.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">{program.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Match Score</span>
                    <span>{recommendation.matchScore}%</span>
                  </div>
                  <Progress value={recommendation.matchScore} />
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">Benefits:</p>
                  <p className="text-sm text-muted-foreground">{program.benefits}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">Requirements:</p>
                  <p className="text-sm text-muted-foreground">{program.requirements}</p>
                </div>

                <div className="text-sm text-muted-foreground">
                  Duration: {program.duration}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
