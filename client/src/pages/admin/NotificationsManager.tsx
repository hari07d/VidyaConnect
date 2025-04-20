import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import QuickNotificationCreator from "@/components/admin/QuickNotificationCreator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { Textarea } from "@/components/ui/textarea";
import { Notification } from "@shared/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  BellRing,
  Calendar,
  Clock,
  Plus,
  Send,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import TranslatedText from "@/components/TranslatedText";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

// Notification form schema
const notificationSchema = z.object({
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  type: z.string().min(1, "Type is required"),
  status: z.string().default("active"),
  validFrom: z.string().min(1, "Valid from date is required"),
  validUntil: z.string().optional(),
});

type NotificationFormValues = z.infer<typeof notificationSchema>;

export default function NotificationsManager() {
  const { toast } = useToast();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isBroadcastDialogOpen, setIsBroadcastDialogOpen] = useState(false);
  const [broadcastStats, setBroadcastStats] = useState<{ success: number; failed: number; total: number } | null>(null);

  // Form setup
  const form = useForm<NotificationFormValues>({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      title: "",
      message: "",
      type: "general",
      status: "active",
      validFrom: new Date().toISOString().split('T')[0],
      validUntil: "",
    },
  });

  // Fetch notifications
  const { data: notifications = [], isLoading, refetch } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
  });

  // Create notification
  const createMutation = useMutation({
    mutationFn: async (data: NotificationFormValues) => {
      // Ensure dates are in ISO string format
      const payload = {
        ...data,
        // Make sure we're sending ISO strings for dates
        validFrom: data.validFrom,
        validUntil: data.validUntil || null,
      };
      
      console.log("Submitting notification with payload:", payload);
      
      const response = await apiRequest("POST", "/api/admin/notifications", payload);
      if (!response.ok) {
        const errorData = await response.json();
        console.error("Server response error:", errorData);
        throw new Error(errorData.message || "Failed to create notification");
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Notification created successfully",
      });
      setIsCreateDialogOpen(false);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
    },
    onError: (error) => {
      console.error("Mutation error:", error);
      toast({
        title: "Error",
        description: "Failed to create notification: " + (error as Error).message,
        variant: "destructive",
      });
    },
  });

  // Delete notification
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/notifications/${id}`);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Notification deleted successfully",
      });
      setIsDeleteDialogOpen(false);
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete notification: " + (error as Error).message,
        variant: "destructive",
      });
    },
  });

  // Broadcast notification
  const broadcastMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest("POST", `/api/admin/notifications/${id}/broadcast`);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Success",
        description: `Notification broadcasted successfully. Sent to ${data.stats.success} out of ${data.stats.total} devotees.`,
      });
      setBroadcastStats(data.stats);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to broadcast notification: " + (error as Error).message,
        variant: "destructive",
      });
    },
  });

  // Handle form submission
  const onSubmit = (data: NotificationFormValues) => {
    console.log("Submitting notification form with data:", data);
    
    // Make sure dates are properly formatted ISO strings for the backend
    const formattedData = {
      ...data,
      validFrom: data.validFrom, // Already an ISO date string
      validUntil: data.validUntil ? data.validUntil : null,
    };
    
    console.log("Formatted data for submission:", formattedData);
    createMutation.mutate(formattedData);
  };

  // Format date for display
  const formatDate = (date: Date | string | null) => {
    if (!date) return "N/A";
    return format(new Date(date), "MMM dd, yyyy");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          <TranslatedText textKey="admin.notifications.title" defaultText="Notifications Management" />
        </h1>
        <div className="flex space-x-3">
          {/* Quick Create Button */}
          <QuickNotificationCreator />
          
          {/* Advanced Create Button */}
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            <TranslatedText textKey="admin.notifications.createNew" defaultText="Advanced Create" />
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <TranslatedText textKey="admin.notifications.cardTitle" defaultText="Notifications" />
          </CardTitle>
          <CardDescription>
            <TranslatedText
              textKey="admin.notifications.cardDescription"
              defaultText="Manage temple notifications and announcements."
            />
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-4">Loading notifications...</div>
          ) : notifications.length === 0 ? (
            <div className="text-center py-4">No notifications found.</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Valid From</TableHead>
                    <TableHead>Valid Until</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {notifications.map((notification) => (
                    <TableRow key={notification.id}>
                      <TableCell className="font-medium truncate max-w-xs">
                        {notification.title}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`${
                            notification.type === "event"
                              ? "bg-blue-50 border-blue-200 text-blue-800"
                              : notification.type === "seva_booking"
                              ? "bg-green-50 border-green-200 text-green-800"
                              : "bg-gray-50 border-gray-200 text-gray-800"
                          }`}
                        >
                          {notification.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={notification.status === "active" ? "default" : "secondary"}
                        >
                          {notification.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(notification.validFrom)}</TableCell>
                      <TableCell>{formatDate(notification.validUntil)}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedNotification(notification);
                            setIsBroadcastDialogOpen(true);
                          }}
                        >
                          <Send className="h-4 w-4 mr-1" />
                          Send
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => {
                            setSelectedNotification(notification);
                            setIsDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Notification Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Notification</DialogTitle>
            <DialogDescription>
              Create a new notification to be sent to temple devotees.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Notification title" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Notification message" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select notification type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="event">Event</SelectItem>
                          <SelectItem value="seva_booking">Seva Booking</SelectItem>
                          <SelectItem value="announcement">Announcement</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select notification status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="draft">Draft</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="validFrom"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Valid From</FormLabel>
                      <FormControl>
                        <div className="flex items-center">
                          <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                          <Input type="date" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="validUntil"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Valid Until (Optional)</FormLabel>
                      <FormControl>
                        <div className="flex items-center">
                          <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                          <Input type="date" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "Creating..." : "Create Notification"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Notification</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this notification? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => selectedNotification && deleteMutation.mutate(selectedNotification.id)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Broadcast Dialog */}
      <Dialog open={isBroadcastDialogOpen} onOpenChange={setIsBroadcastDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Notification</DialogTitle>
            <DialogDescription>
              Send this notification to all active devotees with registered email addresses.
            </DialogDescription>
          </DialogHeader>
          
          {selectedNotification && (
            <div className="border rounded-md p-4 my-4 bg-orange-50">
              <h3 className="font-semibold text-lg">{selectedNotification.title}</h3>
              <p className="mt-2 text-sm text-gray-700">{selectedNotification.message}</p>
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <BellRing className="h-3 w-3 mr-1" />
                <span>Type: {selectedNotification.type}</span>
              </div>
            </div>
          )}
          
          {broadcastStats && (
            <div className="border rounded-md p-4 my-4 bg-green-50">
              <h3 className="font-semibold">Broadcast Results</h3>
              <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold text-green-600">{broadcastStats.success}</p>
                  <p className="text-xs text-gray-600">Successful</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-red-600">{broadcastStats.failed}</p>
                  <p className="text-xs text-gray-600">Failed</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{broadcastStats.total}</p>
                  <p className="text-xs text-gray-600">Total</p>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsBroadcastDialogOpen(false);
                setBroadcastStats(null);
              }}
            >
              Close
            </Button>
            {!broadcastStats && (
              <Button
                onClick={() => selectedNotification && broadcastMutation.mutate(selectedNotification.id)}
                disabled={broadcastMutation.isPending}
              >
                <Send className="h-4 w-4 mr-2" />
                {broadcastMutation.isPending ? "Sending..." : "Send to All Devotees"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
