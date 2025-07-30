import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, Star, StarHalf, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useJourney } from "@/components/JourneyTracker";

export function SurveyModal() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const { userId } = useJourney();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<number, any>>({});

  const { data: surveys = [], isLoading: loadingSurveys } = useQuery({
    queryKey: ["/api/surveys/active"],
  });

  const { data: questions = [], isLoading: loadingQuestions } = useQuery({
    queryKey: ["/api/surveys", surveys?.[0]?.id, "questions"],
    enabled: Boolean(surveys?.[0]?.id),
  });

  const submitResponseMutation = useMutation({
    mutationFn: async (response: any) => {
      const res = await fetch(`/api/surveys/${surveys[0].id}/respond`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(response),
      });
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Thank you for your feedback!",
        description: "Your response has been recorded.",
      });
      setIsOpen(false);
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to submit your response. Please try again.",
      });
    },
  });

  const handleResponse = (questionId: number, response: any) => {
    setResponses((prev) => ({ ...prev, [questionId]: response }));
    if (currentQuestionIndex < (questions?.length || 0) - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      const allResponses = Object.entries(responses).map(([questionId, response]) => ({
        surveyId: surveys[0].id,
        questionId: parseInt(questionId),
        userId,
        response,
      }));
      submitResponseMutation.mutate(allResponses);
    }
  };

  // Always show the floating button, even if there are no active surveys
  const floatingButton = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-50"
    >
      <Button
        onClick={() => setIsOpen(true)}
        size="lg"
        className="rounded-full shadow-lg"
      >
        <MessageSquare className="h-5 w-5 mr-2" />
        Share Feedback
      </Button>
    </motion.div>
  );

  // Show floating button even if loading or no surveys
  if (loadingSurveys || loadingQuestions || !surveys.length || !questions.length) {
    return floatingButton;
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <>
      {floatingButton}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{surveys[0].title}</DialogTitle>
            <DialogDescription>{surveys[0].description}</DialogDescription>
          </DialogHeader>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4 py-4"
            >
              {currentQuestion.type === "rating" ? (
                <div className="flex justify-center space-x-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <Button
                      key={rating}
                      variant="outline"
                      className="p-2"
                      onClick={() => handleResponse(currentQuestion.id, rating)}
                    >
                      {rating <= 3 ? <StarHalf className="h-6 w-6" /> : <Star className="h-6 w-6" />}
                      <span className="sr-only">Rate {rating} stars</span>
                    </Button>
                  ))}
                </div>
              ) : (
                <textarea
                  className="w-full min-h-[100px] p-2 border rounded"
                  placeholder="Share your thoughts..."
                  onChange={(e) => handleResponse(currentQuestion.id, e.target.value)}
                />
              )}
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-between mt-4">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </Button>
            {submitResponseMutation.isPending ? (
              <Button disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting
              </Button>
            ) : (
              <Button
                onClick={() => {
                  if (currentQuestionIndex === questions.length - 1) {
                    submitResponseMutation.mutate(responses);
                  } else {
                    setCurrentQuestionIndex((prev) => prev + 1);
                  }
                }}
              >
                {currentQuestionIndex === questions.length - 1 ? "Submit" : "Next"}
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}