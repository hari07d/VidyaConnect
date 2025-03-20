import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { insertSevaBookingSchema } from "@shared/schema";
import type { SevaBooking, InsertSevaBooking, Devotee, SevaItem } from "@shared/schema";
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
import { format } from "date-fns";

export default function SevaBookingsManager() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<SevaBooking | null>(null);
  const { toast } = useToast();

  // Fetch all required data
  const { data: bookings = [] } = useQuery<SevaBooking[]>({
    queryKey: ["/api/seva-bookings"],
  });

  const { data: devotees = [] } = useQuery<Devotee[]>({
    queryKey: ["/api/devotees"],
  });

  const { data: sevaItems = [] } = useQuery<SevaItem[]>({
    queryKey: ["/api/seva-items"],
  });

  // Create booking mutation
  const createMutation = useMutation({
    mutationFn: async (values: InsertSevaBooking) => {
      const response = await apiRequest("/api/seva-bookings", {
        method: "POST",
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create booking");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-bookings"] });
      setIsAddOpen(false);
      toast({
        title: "Success",
        description: "Seva booking created successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to create booking",
      });
    },
  });

  // Update booking mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, values }: { id: number; values: InsertSevaBooking }) => {
      const response = await apiRequest(`/api/seva-bookings/${id}`, {
        method: "PATCH",
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to update booking");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-bookings"] });
      setSelectedBooking(null);
      setIsAddOpen(false);
      toast({
        title: "Success",
        description: "Seva booking updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to update booking",
      });
    },
  });

  // Delete booking mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest(`/api/seva-bookings/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete booking");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seva-bookings"] });
      toast({
        title: "Success",
        description: "Seva booking deleted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to delete booking",
      });
    },
  });

  // Form definition
  const form = useForm<InsertSevaBooking>({
    resolver: zodResolver(insertSevaBookingSchema),
    defaultValues: {
      devoteeId: undefined,
      sevaItemId: undefined,
      bookingDate: new Date().toISOString().split('T')[0],
      sevaDate: "",
      sevaTime: "",
      amount: 0,
      paymentType: "",
      transactionId: "",
    },
  });

  // Form submission handler
  const onSubmit = (values: InsertSevaBooking) => {
    if (selectedBooking) {
      updateMutation.mutate({ id: selectedBooking.id, values });
    } else {
      createMutation.mutate(values);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Seva Bookings Management</h1>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Booking
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedBooking ? "Edit Seva Booking" : "Add New Seva Booking"}
              </DialogTitle>
              <DialogDescription>
                Fill in the details to {selectedBooking ? "update" : "create"} a seva booking.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="devoteeId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Devotee</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(Number(value))}
                        value={field.value?.toString()}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select devotee" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {devotees.map((devotee) => (
                            <SelectItem
                              key={devotee.id}
                              value={devotee.id.toString()}
                            >
                              {devotee.name} - {devotee.mobileNumber}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="sevaItemId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Seva</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(Number(value))}
                        value={field.value?.toString()}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select seva" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {sevaItems.map((item) => (
                            <SelectItem
                              key={item.id}
                              value={item.id.toString()}
                            >
                              {item.name} - ₹{item.amount}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="sevaDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Seva Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="sevaTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Seva Time</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Amount</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="paymentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Type</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select payment type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="CC_AVENUE">CC Avenue</SelectItem>
                          <SelectItem value="CASH">Cash</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="transactionId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Transaction ID / Cheque No</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter transaction ID or cheque number"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Required for CC Avenue payments
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={createMutation.isPending || updateMutation.isPending}
                >
                  {createMutation.isPending || updateMutation.isPending
                    ? "Saving..."
                    : selectedBooking ? "Update Booking" : "Create Booking"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Seva Bookings</CardTitle>
          <CardDescription>
            Manage all seva bookings and their details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Devotee</TableHead>
                <TableHead>Seva</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => {
                const devotee = devotees.find(d => d.id === booking.devoteeId);
                const sevaItem = sevaItems.find(s => s.id === booking.sevaItemId);

                return (
                  <TableRow key={booking.id}>
                    <TableCell>{booking.id}</TableCell>
                    <TableCell>{devotee?.name || 'Unknown'}</TableCell>
                    <TableCell>{sevaItem?.name || 'Unknown'}</TableCell>
                    <TableCell>{format(new Date(booking.sevaDate), 'dd/MM/yyyy')}</TableCell>
                    <TableCell>{booking.sevaTime}</TableCell>
                    <TableCell>₹{booking.amount}</TableCell>
                    <TableCell>
                      {booking.paymentType}
                      {booking.transactionId && (
                        <span className="block text-xs text-muted-foreground">
                          ID: {booking.transactionId}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setSelectedBooking(booking);
                            form.reset({
                              devoteeId: booking.devoteeId,
                              sevaItemId: booking.sevaItemId,
                              sevaDate: format(new Date(booking.sevaDate), 'yyyy-MM-dd'),
                              sevaTime: booking.sevaTime,
                              amount: booking.amount,
                              paymentType: booking.paymentType,
                              transactionId: booking.transactionId || '',
                            });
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
                              <AlertDialogTitle>Delete Booking</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this seva booking? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deleteMutation.mutate(booking.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                {deleteMutation.isPending ? "Deleting..." : "Delete"}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}