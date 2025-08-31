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
      return apiRequest("POST", "/api/devotees", values);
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
      return apiRequest("PATCH", `/api/devotees/${id}`, values);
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
      return apiRequest("DELETE", `/api/devotees/${id}`);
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

      {/* Devotees Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Devotees ({devotees.length})</CardTitle>
          <CardDescription>Manage all registered devotees</CardDescription>
        </CardHeader>
        <CardContent>
          {devotees.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No devotees found</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Mobile Number</TableHead>
                  <TableHead>Group</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Rashi</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {devotees.map((devotee) => (
                  <TableRow key={devotee.id}>
                    <TableCell className="font-medium">{devotee.id}</TableCell>
                    <TableCell>{devotee.name}</TableCell>
                    <TableCell>{devotee.email || "-"}</TableCell>
                    <TableCell>{devotee.mobileNumber || "-"}</TableCell>
                    <TableCell>{devotee.devoteeGroup || "-"}</TableCell>
                    <TableCell>{devotee.city || "-"}</TableCell>
                    <TableCell>{devotee.rashi || "-"}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedDevotee(devotee)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete
                                the devotee "{devotee.name}" from the system.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deleteMutation.mutate(devotee.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Delete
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
          )}
        </CardContent>
      </Card>
    </div>
  );
}