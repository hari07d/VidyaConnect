import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Heart, Brain, Dumbbell, Flower2, Target, Edit, Trash, Plus } from "lucide-react";

import { WellnessMetric, WellnessGoal, insertWellnessMetricSchema, insertWellnessGoalSchema } from "@shared/schema";

// DEMO_USER_ID is used for demonstration purposes
const DEMO_USER_ID = "demo-user-123";

export default function WellnessMetricsManager() {
  const { toast } = useToast();
  const [isGoalDialogOpen, setIsGoalDialogOpen] = useState(false);
  const [isMetricDialogOpen, setIsMetricDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<WellnessGoal | null>(null);
  const [editingMetric, setEditingMetric] = useState<WellnessMetric | null>(null);

  // Fetch wellness metrics data
  const { data: metrics = [], isLoading: isLoadingMetrics, refetch: refetchMetrics } = useQuery<WellnessMetric[]>({
    queryKey: [`/api/wellness/metrics/${DEMO_USER_ID}`],
  });

  // Fetch wellness goals data
  const { data: goals = [], isLoading: isLoadingGoals, refetch: refetchGoals } = useQuery<WellnessGoal[]>({
    queryKey: [`/api/wellness/goals/${DEMO_USER_ID}`],
  });

  // Goal form validation schema
  const goalFormSchema = insertWellnessGoalSchema.extend({
    progress: z.preprocess(
      (val) => (val === '' ? 0 : Number(val)),
      z.number().min(0).max(100)
    ),
  });

  // Metric form validation schema
  const metricFormSchema = insertWellnessMetricSchema;

  // Create goal form
  const goalForm = useForm<z.infer<typeof goalFormSchema>>({
    resolver: zodResolver(goalFormSchema),
    defaultValues: {
      userId: DEMO_USER_ID,
      title: "",
      description: "",
      category: "",
      targetValue: 0,
      currentValue: 0,
      progress: 0,
    },
  });

  // Create metric form
  const metricForm = useForm<z.infer<typeof metricFormSchema>>({
    resolver: zodResolver(metricFormSchema),
    defaultValues: {
      userId: DEMO_USER_ID,
      name: "",
      category: "",
      value: 0,
      unit: "",
      date: new Date().toISOString().split('T')[0],
    },
  });

  // Create goal mutation
  const createGoalMutation = useMutation({
    mutationFn: async (values: z.infer<typeof goalFormSchema>) => {
      const res = await fetch("/api/wellness/goals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create goal");
      }

      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Wellness goal created successfully",
      });
      setIsGoalDialogOpen(false);
      goalForm.reset();
      queryClient.invalidateQueries({ queryKey: [`/api/wellness/goals/${DEMO_USER_ID}`] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update goal mutation
  const updateGoalMutation = useMutation({
    mutationFn: async ({ id, values }: { id: number, values: z.infer<typeof goalFormSchema> }) => {
      const res = await fetch(`/api/wellness/goals/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to update goal");
      }

      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Wellness goal updated successfully",
      });
      setIsGoalDialogOpen(false);
      goalForm.reset();
      queryClient.invalidateQueries({ queryKey: [`/api/wellness/goals/${DEMO_USER_ID}`] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete goal mutation
  const deleteGoalMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/wellness/goals/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete goal");
      }
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Wellness goal deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: [`/api/wellness/goals/${DEMO_USER_ID}`] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Create metric mutation
  const createMetricMutation = useMutation({
    mutationFn: async (values: z.infer<typeof metricFormSchema>) => {
      const res = await fetch("/api/wellness/metrics", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create metric");
      }

      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Wellness metric created successfully",
      });
      setIsMetricDialogOpen(false);
      metricForm.reset();
      queryClient.invalidateQueries({ queryKey: [`/api/wellness/metrics/${DEMO_USER_ID}`] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Handler for opening goal dialog in edit mode
  const handleEditGoal = (goal: WellnessGoal) => {
    setEditingGoal(goal);
    goalForm.reset({
      userId: goal.userId,
      title: goal.title,
      description: goal.description,
      category: goal.category,
      targetValue: goal.targetValue,
      currentValue: goal.currentValue,
      progress: goal.progress,
    });
    setIsGoalDialogOpen(true);
  };

  // Handler for opening metric dialog in edit mode
  const handleEditMetric = (metric: WellnessMetric) => {
    setEditingMetric(metric);
    metricForm.reset({
      userId: metric.userId,
      name: metric.name,
      category: metric.category,
      value: metric.value,
      unit: metric.unit,
      date: new Date(metric.date).toISOString().split('T')[0],
    });
    setIsMetricDialogOpen(true);
  };

  // Handler for submitting goal form
  const onGoalSubmit = (values: z.infer<typeof goalFormSchema>) => {
    if (editingGoal) {
      updateGoalMutation.mutate({ id: editingGoal.id, values });
    } else {
      createGoalMutation.mutate(values);
    }
  };

  // Handler for submitting metric form
  const onMetricSubmit = (values: z.infer<typeof metricFormSchema>) => {
    createMetricMutation.mutate(values);
  };

  // Get icon for the wellness category
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'meditation':
        return <Flower2 className="h-5 w-5 text-orange-600" />;
      case 'mental':
        return <Brain className="h-5 w-5 text-blue-600" />;
      case 'physical':
        return <Dumbbell className="h-5 w-5 text-green-600" />;
      case 'spiritual':
        return <Heart className="h-5 w-5 text-purple-600" />;
      default:
        return <Target className="h-5 w-5 text-gray-600" />;
    }
  };

  // Handler for canceling editing
  const handleCancelEdit = () => {
    setEditingGoal(null);
    setEditingMetric(null);
    goalForm.reset();
    metricForm.reset();
    setIsGoalDialogOpen(false);
    setIsMetricDialogOpen(false);
  };

  // Handler for opening new goal dialog
  const handleNewGoal = () => {
    setEditingGoal(null);
    goalForm.reset({
      userId: DEMO_USER_ID,
      title: "",
      description: "",
      category: "",
      targetValue: 0,
      currentValue: 0,
      progress: 0,
    });
    setIsGoalDialogOpen(true);
  };

  // Handler for opening new metric dialog
  const handleNewMetric = () => {
    setEditingMetric(null);
    metricForm.reset({
      userId: DEMO_USER_ID,
      name: "",
      category: "",
      value: 0,
      unit: "",
      date: new Date().toISOString().split('T')[0],
    });
    setIsMetricDialogOpen(true);
  };

  if (isLoadingMetrics || isLoadingGoals) {
    return <div className="flex justify-center p-12">Loading wellness data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-orange-800">Wellness Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage wellness metrics and goals for devotees
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700"
            onClick={handleNewMetric}
          >
            <Plus className="h-4 w-4" />
            Add Metric
          </Button>
          <Button 
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700"
            onClick={handleNewGoal}
          >
            <Plus className="h-4 w-4" />
            Add Goal
          </Button>
        </div>
      </div>

      <Tabs defaultValue="goals" className="space-y-4">
        <TabsList className="bg-orange-50 text-orange-700">
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="goals" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {goals.map((goal) => (
              <Card key={goal.id} className="border-orange-100">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <CardTitle className="text-lg font-medium text-orange-800">{goal.title}</CardTitle>
                      <Badge variant="outline" className="bg-orange-50 border-orange-200">
                        {getCategoryIcon(goal.category)}
                        <span className="ml-1">{goal.category}</span>
                      </Badge>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleEditGoal(goal)}
                      >
                        <Edit className="h-4 w-4 text-orange-600" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this goal?")) {
                            deleteGoalMutation.mutate(goal.id);
                          }
                        }}
                      >
                        <Trash className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">{goal.description}</p>
                      <div className="flex justify-between items-center text-sm">
                        <span>Progress:</span>
                        <span className="font-medium">{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-2 mt-1" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="border rounded p-2 bg-orange-50">
                        <p className="text-muted-foreground text-xs">Target</p>
                        <p className="font-medium">{goal.targetValue}</p>
                      </div>
                      <div className="border rounded p-2 bg-green-50">
                        <p className="text-muted-foreground text-xs">Current</p>
                        <p className="font-medium">{goal.currentValue}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {goals.length === 0 && (
            <Card className="border-dashed border-orange-200">
              <CardContent className="flex flex-col items-center justify-center p-6">
                <Target className="h-12 w-12 text-orange-300 mb-4" />
                <p className="text-muted-foreground text-center">
                  No wellness goals found. Create a goal to start tracking spiritual wellness progress.
                </p>
                <Button 
                  variant="default" 
                  className="mt-4 bg-orange-600 hover:bg-orange-700" 
                  onClick={handleNewGoal}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Goal
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="metrics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {metrics.map((metric) => (
              <Card key={metric.id} className="border-orange-100">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <CardTitle className="text-lg font-medium text-orange-800">{metric.name}</CardTitle>
                      <Badge variant="outline" className="bg-orange-50 border-orange-200">
                        {getCategoryIcon(metric.category)}
                        <span className="ml-1">{metric.category}</span>
                      </Badge>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleEditMetric(metric)}
                      >
                        <Edit className="h-4 w-4 text-orange-600" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold">{metric.value}</span>
                      <span className="text-sm text-muted-foreground">{metric.unit}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Recorded on: {new Date(metric.date).toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {metrics.length === 0 && (
            <Card className="border-dashed border-orange-200">
              <CardContent className="flex flex-col items-center justify-center p-6">
                <Heart className="h-12 w-12 text-orange-300 mb-4" />
                <p className="text-muted-foreground text-center">
                  No wellness metrics recorded yet. Add metrics to track spiritual and physical well-being.
                </p>
                <Button 
                  variant="default" 
                  className="mt-4 bg-orange-600 hover:bg-orange-700" 
                  onClick={handleNewMetric}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Record First Metric
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Goal Dialog */}
      <Dialog open={isGoalDialogOpen} onOpenChange={setIsGoalDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingGoal ? "Edit Goal" : "Add New Wellness Goal"}</DialogTitle>
            <DialogDescription>
              {editingGoal 
                ? "Update this wellness goal's details"
                : "Create a new wellness goal to track spiritual or physical progress"}
            </DialogDescription>
          </DialogHeader>

          <Form {...goalForm}>
            <form onSubmit={goalForm.handleSubmit(onGoalSubmit)} className="space-y-4">
              <FormField
                control={goalForm.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Goal Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Daily Meditation" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={goalForm.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Practice meditation for 30 minutes daily" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={goalForm.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input placeholder="Meditation, Spiritual, Physical" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={goalForm.control}
                  name="targetValue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Target Value</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={(e) => field.onChange(Number(e.target.value))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={goalForm.control}
                  name="currentValue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Value</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={(e) => field.onChange(Number(e.target.value))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={goalForm.control}
                name="progress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Progress (%)</FormLabel>
                    <FormControl>
                      <Input type="number" min="0" max="100" {...field} onChange={(e) => field.onChange(Number(e.target.value))} />
                    </FormControl>
                    <FormDescription>
                      Current progress toward this goal (0-100%)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="button" variant="outline" onClick={handleCancelEdit}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
                  {editingGoal ? "Update Goal" : "Create Goal"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Metric Dialog */}
      <Dialog open={isMetricDialogOpen} onOpenChange={setIsMetricDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingMetric ? "Edit Metric" : "Add New Wellness Metric"}</DialogTitle>
            <DialogDescription>
              {editingMetric 
                ? "Update this wellness metric's details"
                : "Record a new wellness metric to track spiritual or physical health"}
            </DialogDescription>
          </DialogHeader>

          <Form {...metricForm}>
            <form onSubmit={metricForm.handleSubmit(onMetricSubmit)} className="space-y-4">
              <FormField
                control={metricForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Metric Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Meditation Time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={metricForm.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input placeholder="Meditation, Spiritual, Physical" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={metricForm.control}
                  name="value"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Value</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={(e) => field.onChange(Number(e.target.value))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={metricForm.control}
                  name="unit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Unit</FormLabel>
                      <FormControl>
                        <Input placeholder="minutes, times, days" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={metricForm.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="button" variant="outline" onClick={handleCancelEdit}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
                  {editingMetric ? "Update Metric" : "Record Metric"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}