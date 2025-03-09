import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2, Plus } from "lucide-react";

export default function SurveyManager() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isQuestionDialogOpen, setIsQuestionDialogOpen] = useState(false);
  const [selectedSurveyId, setSelectedSurveyId] = useState<number | null>(null);
  const { toast } = useToast();

  const { data: surveys = [] } = useQuery({
    queryKey: ["/api/surveys/active"],
  });

  const createSurveyMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/admin/surveys", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/surveys/active"] });
      setIsCreateDialogOpen(false);
      toast({
        title: "Success",
        description: "Survey created successfully",
      });
    },
  });

  const createQuestionMutation = useMutation({
    mutationFn: async ({ surveyId, data }: any) => {
      const res = await apiRequest(
        "POST",
        `/api/admin/surveys/${surveyId}/questions`,
        data
      );
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/surveys"] });
      setIsQuestionDialogOpen(false);
      toast({
        title: "Success",
        description: "Question added successfully",
      });
    },
  });

  const handleCreateSurvey = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title"),
      description: formData.get("description"),
      isActive: true,
    };
    createSurveyMutation.mutate(data);
  };

  const handleCreateQuestion = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      question: formData.get("question"),
      type: formData.get("type"),
      required: true,
      order: 1,
      options: formData.get("type") === "multiple-choice"
        ? (formData.get("options") as string).split(",").map(o => o.trim())
        : null,
    };
    createQuestionMutation.mutate({
      surveyId: selectedSurveyId,
      data,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Feedback Surveys</h1>
        <Button onClick={() => setIsCreateDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Survey
        </Button>
      </div>

      <div className="grid gap-6">
        {surveys.map((survey) => (
          <Card key={survey.id}>
            <CardHeader>
              <CardTitle>{survey.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{survey.description}</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedSurveyId(survey.id);
                  setIsQuestionDialogOpen(true);
                }}
              >
                Add Question
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Survey</DialogTitle>
            <DialogDescription>
              Create a new feedback survey to gather user insights.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateSurvey} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Survey Title</Label>
              <Input id="title" name="title" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" name="description" required />
            </div>
            <Button type="submit" disabled={createSurveyMutation.isPending}>
              {createSurveyMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Create Survey
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isQuestionDialogOpen} onOpenChange={setIsQuestionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Question</DialogTitle>
            <DialogDescription>
              Add a new question to the survey.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateQuestion} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="question">Question</Label>
              <Input id="question" name="question" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Question Type</Label>
              <Select name="type" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select question type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="text">Text Response</SelectItem>
                  <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="options">
                Options (comma-separated, for multiple choice only)
              </Label>
              <Input id="options" name="options" />
            </div>
            <Button type="submit" disabled={createQuestionMutation.isPending}>
              {createQuestionMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Add Question
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
