import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import type { SevaGroup } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useAdminAuth } from "@/lib/adminAuth";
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

export default function SevaGroupsManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();
  const { isLoggedIn } = useAdminAuth();

  const { data: sevaGroups = [], refetch } = useQuery<SevaGroup[]>({
    queryKey: ["/api/seva-groups"],
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("1. Form submission started");

    if (!isLoggedIn) {
      toast({
        variant: "destructive",
        title: "Authentication Required",
        description: "Please log in to create Seva categories",
      });
      setLocation("/admin/login");
      return;
    }

    if (!name || !description) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Both name and description are required",
      });
      return;
    }

    setIsSubmitting(true);
    console.log("2. Sending data to server:", { name, description });

    try {
      const response = await fetch("/api/admin/seva-groups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, description }),
        credentials: "include"
      });

      console.log("3. Server response received:", response.status);
      const data = await response.json();
      console.log("4. Response data:", data);

      if (!response.ok) {
        if (response.status === 401) {
          toast({
            variant: "destructive",
            title: "Session Expired",
            description: "Please log in again",
          });
          setLocation("/admin/login");
          return;
        }
        throw new Error(data.message || "Failed to create seva category");
      }

      // Success handling
      await refetch();
      setIsAddOpen(false);
      setName("");
      setDescription("");

      toast({
        title: "Success",
        description: "Seva category created successfully",
      });
    } catch (error) {
      console.error("5. Submit error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create seva category",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isLoggedIn) {
    setLocation("/admin/login");
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Seva Categories</h2>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>Add New Category</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Seva Category</DialogTitle>
              <DialogDescription>
                Create a new seva category here.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <Input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter category name"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter category description"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating..." : "Create Category"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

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