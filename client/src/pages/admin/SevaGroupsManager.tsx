import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import type { SevaGroup } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useAdminAuth } from "@/lib/adminAuth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLocation } from "wouter";

const sevaGroupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
});

type SevaGroupFormData = z.infer<typeof sevaGroupSchema>;

export default function SevaGroupsManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAdminAuth();

  const { data: sevaGroups = [], refetch } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  const form = useForm<SevaGroupFormData>({
    resolver: zodResolver(sevaGroupSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  async function onSubmit(values: SevaGroupFormData) {
    try {
      setIsSubmitting(true);
      console.log("Submitting form with values:", values);

      if (!isAuthenticated) {
        console.log("Not authenticated, redirecting to login");
        toast({
          variant: "destructive",
          title: "Session Expired",
          description: "Please log in again to continue",
        });
        setLocation("/admin/login");
        return;
      }

      const response = await fetch("/api/admin/seva-groups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
        credentials: 'include'  // Important: Include credentials
      });

      const data = await response.json();
      console.log("Server response:", { status: response.status, data });

      if (!response.ok) {
        if (response.status === 401) {
          console.log("Authentication error, redirecting to login");
          toast({
            variant: "destructive",
            title: "Session Expired",
            description: "Please log in again to continue",
          });
          setLocation("/admin/login");
          return;
        }
        throw new Error(data.message || "Failed to create seva category");
      }

      // Success handling
      await refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/seva-groups"] });
      setIsAddOpen(false);
      form.reset();

      toast({
        title: "Success",
        description: "Seva category created successfully",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create seva category",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isAuthenticated) {
    console.log("Not authenticated, redirecting to login");
    setLocation("/admin/login");
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Seva Categories</h2>
        <Button onClick={() => setIsAddOpen(true)}>Add New Category</Button>
      </div>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Seva Category</DialogTitle>
            <DialogDescription>
              Create a new seva category here.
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
                      <Input placeholder="Enter category name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter category description" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating..." : "Create Category"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>All Seva Categories</CardTitle>
          <CardDescription>
            Manage all seva categories and their details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sevaGroups.map((group) => (
                <TableRow key={group.id}>
                  <TableCell>{group.name}</TableCell>
                  <TableCell>{group.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}