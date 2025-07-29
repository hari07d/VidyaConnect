import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Devotee } from "@shared/schema";
import { insertDevoteeSchema } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2 } from "lucide-react";
import * as z from 'zod';
import { DataLoadingOverlay, FormLoadingOverlay } from "@/components/ui/loading-overlay";
import { OmSpinner } from "@/components/ui/spiritual-spinner";

export default function DevoteesManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedDevotee, setSelectedDevotee] = useState<Devotee | null>(null);
  const { toast } = useToast();

  // Fetch all devotees
  const { data: devotees = [] } = useQuery<Devotee[]>({
    queryKey: ["/api/devotees"],
  });

  // Create devotee mutation
  const createMutation = useMutation({
    mutationFn: async (values: z.infer<typeof insertDevoteeSchema>) => {
      return apiRequest("/api/devotees", {
        method: "POST",
        body: values,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/devotees"] });
      setIsAddOpen(false);
      toast({
        title: "Success",
        description: "Devotee created successfully",
      });
    },
  });

  // Update devotee mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, values }: { id: number; values: z.infer<typeof insertDevoteeSchema> }) => {
      return apiRequest(`/api/devotees/${id}`, {
        method: "PATCH",
        body: values,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/devotees"] });
      setSelectedDevotee(null);
      toast({
        title: "Success",
        description: "Devotee updated successfully",
      });
    },
  });

  // Delete devotee mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest(`/api/devotees/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/devotees"] });
      toast({
        title: "Success",
        description: "Devotee deleted successfully",
      });
    },
  });

  // Form definition
  const form = useForm({
    resolver: zodResolver(insertDevoteeSchema),
    defaultValues: {
      name: "",
      devoteeGroup: "",
      mobileNumber: "",
      rashi: "",
      nakshatra: "",
      gotra: "",
    },
  });

  // Form submission handler
  const onSubmit = (values: z.infer<typeof insertDevoteeSchema>) => {
    if (selectedDevotee) {
      updateMutation.mutate({ id: selectedDevotee.id, values });
    } else {
      createMutation.mutate(values);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Devotees Management</h1>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Devotee
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Devotee</DialogTitle>
              <DialogDescription>
                Fill in the details to add a new devotee.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter devotee name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="devoteeGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Devotee Group</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter devotee group" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="mobileNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mobile Number</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter mobile number"
                          type="tel"
                          pattern="[0-9]{10}"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Enter 10-digit mobile number
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="rashi"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rashi</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select rashi" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Mesha">Mesha</SelectItem>
                          <SelectItem value="Vrishabha">Vrishabha</SelectItem>
                          <SelectItem value="Mithuna">Mithuna</SelectItem>
                          <SelectItem value="Karkataka">Karkataka</SelectItem>
                          <SelectItem value="Simha">Simha</SelectItem>
                          <SelectItem value="Kanya">Kanya</SelectItem>
                          <SelectItem value="Tula">Tula</SelectItem>
                          <SelectItem value="Vrishchika">Vrishchika</SelectItem>
                          <SelectItem value="Dhanu">Dhanu</SelectItem>
                          <SelectItem value="Makara">Makara</SelectItem>
                          <SelectItem value="Kumba">Kumba</SelectItem>
                          <SelectItem value="Meena">Meena</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nakshatra"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nakshatra</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter nakshatra" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="gotra"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gotra</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter gotra" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={createMutation.isPending || updateMutation.isPending}
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    <div className="flex items-center gap-2">
                      <OmSpinner size="sm" />
                      Saving...
                    </div>
                  ) : (
                    "Save Devotee"
                  )}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Devotees</CardTitle>
          <CardDescription>
            Manage all registered devotees and their details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Group</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Rashi</TableHead>
                <TableHead>Nakshatra</TableHead>
                <TableHead>Gotra</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {devotees.map((devotee) => (
                <TableRow key={devotee.id}>
                  <TableCell>{devotee.id}</TableCell>
                  <TableCell>{devotee.name}</TableCell>
                  <TableCell>{devotee.devoteeGroup}</TableCell>
                  <TableCell>{devotee.mobileNumber}</TableCell>
                  <TableCell>{devotee.rashi}</TableCell>
                  <TableCell>{devotee.nakshatra}</TableCell>
                  <TableCell>{devotee.gotra}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setSelectedDevotee(devotee);
                          form.reset(devotee);
                          setIsAddOpen(true);
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Devotee</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete this devotee? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => deleteMutation.mutate(devotee.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              {deleteMutation.isPending ? (
                                <div className="flex items-center gap-2">
                                  <OmSpinner size="sm" />
                                  Deleting...
                                </div>
                              ) : (
                                "Delete"
                              )}
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}