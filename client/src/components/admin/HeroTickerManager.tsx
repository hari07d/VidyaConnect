import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PlusCircle, Edit2, Trash2, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { HeroTickerMessage, InsertHeroTickerMessage } from "@shared/schema";
import { Textarea } from "@/components/ui/textarea";

type TickerFormData = {
  message: string;
  page: string;
  backgroundColor: string;
  textColor: string;
  speed: number;
  position: number;
  isActive: boolean;
};

export function HeroTickerManager() {
  const { toast } = useToast();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingTicker, setEditingTicker] = useState<HeroTickerMessage | null>(null);
  const [tickerToDelete, setTickerToDelete] = useState<HeroTickerMessage | null>(null);
  
  const [formData, setFormData] = useState<TickerFormData>({
    message: "",
    page: "home",
    backgroundColor: "bg-orange-600",
    textColor: "text-white",
    speed: 50,
    position: 0,
    isActive: true,
  });

  // Fetch ticker messages
  const { data: tickerMessages = [], isLoading } = useQuery({
    queryKey: ["/api/hero-ticker-messages"],
    queryFn: async () => {
      const response = await fetch("/api/hero-ticker-messages", {
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to fetch ticker messages");
      return response.json() as Promise<HeroTickerMessage[]>;
    },
  });

  // Add mutation
  const addMutation = useMutation({
    mutationFn: async (data: InsertHeroTickerMessage) => {
      return apiRequest("POST", "/api/admin/hero-ticker-messages", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-ticker-messages"] });
      setIsAddDialogOpen(false);
      resetForm();
      toast({
        title: "Success",
        description: "Ticker message added successfully",
      });
    },
    onError: (error) => {
      console.error("Error adding ticker message:", error);
      toast({
        title: "Error",
        description: "Failed to add ticker message",
        variant: "destructive",
      });
    },
  });

  // Edit mutation
  const editMutation = useMutation({
    mutationFn: async (data: { id: number; updates: Partial<InsertHeroTickerMessage> }) => {
      return apiRequest("PUT", `/api/admin/hero-ticker-messages/${data.id}`, data.updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-ticker-messages"] });
      setIsEditDialogOpen(false);
      setEditingTicker(null);
      resetForm();
      toast({
        title: "Success",
        description: "Ticker message updated successfully",
      });
    },
    onError: (error) => {
      console.error("Error updating ticker message:", error);
      toast({
        title: "Error",
        description: "Failed to update ticker message",
        variant: "destructive",
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/admin/hero-ticker-messages/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/hero-ticker-messages"] });
      setTickerToDelete(null);
      toast({
        title: "Success",
        description: "Ticker message deleted successfully",
      });
    },
    onError: (error) => {
      console.error("Error deleting ticker message:", error);
      toast({
        title: "Error",
        description: "Failed to delete ticker message",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      message: "",
      page: "home",
      backgroundColor: "bg-orange-600",
      textColor: "text-white",
      speed: 50,
      position: 0,
      isActive: true,
    });
  };

  const handleAdd = () => {
    setIsAddDialogOpen(true);
    resetForm();
  };

  const handleEdit = (ticker: HeroTickerMessage) => {
    setEditingTicker(ticker);
    setFormData({
      message: ticker.message,
      page: ticker.page,
      backgroundColor: ticker.backgroundColor || "bg-orange-600",
      textColor: ticker.textColor || "text-white",
      speed: ticker.speed || 50,
      position: ticker.position,
      isActive: ticker.isActive,
    });
    setIsEditDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.message.trim()) {
      toast({
        title: "Error",
        description: "Please enter a message",
        variant: "destructive",
      });
      return;
    }

    if (isEditDialogOpen && editingTicker) {
      editMutation.mutate({ id: editingTicker.id, updates: formData });
    } else {
      addMutation.mutate(formData);
    }
  };

  const backgroundColors = [
    { value: "bg-orange-600", label: "Temple Orange" },
    { value: "bg-red-600", label: "Red" },
    { value: "bg-amber-600", label: "Amber" },
    { value: "bg-yellow-600", label: "Yellow" },
    { value: "bg-green-600", label: "Green" },
    { value: "bg-blue-600", label: "Blue" },
    { value: "bg-purple-600", label: "Purple" },
    { value: "bg-gray-800", label: "Dark Gray" },
  ];

  const textColors = [
    { value: "text-white", label: "White" },
    { value: "text-black", label: "Black" },
    { value: "text-yellow-300", label: "Yellow" },
    { value: "text-orange-300", label: "Orange" },
  ];

  return (
    <Card className="mb-6" data-testid="card-ticker-manager">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2" data-testid="text-ticker-title">
              <MessageSquare className="h-5 w-5" />
              Scrolling Ticker Messages
            </CardTitle>
            <CardDescription data-testid="text-ticker-description">
              Manage announcements that scroll across the hero section
            </CardDescription>
          </div>
          <Button onClick={handleAdd} data-testid="button-add-ticker">
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Message
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8" data-testid="text-loading">Loading ticker messages...</div>
        ) : tickerMessages.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground" data-testid="text-no-messages">
            No ticker messages yet. Add one to get started!
          </div>
        ) : (
          <div className="space-y-3">
            {tickerMessages.map((ticker) => (
              <div
                key={ticker.id}
                className="flex items-center justify-between p-4 border rounded-lg"
                data-testid={`ticker-message-${ticker.id}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium" data-testid={`text-ticker-message-${ticker.id}`}>{ticker.message}</p>
                    {!ticker.isActive && (
                      <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                        Inactive
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground flex gap-4">
                    <span data-testid={`text-ticker-page-${ticker.id}`}>Page: {ticker.page}</span>
                    <span data-testid={`text-ticker-speed-${ticker.id}`}>Speed: {ticker.speed}px/s</span>
                    <span data-testid={`text-ticker-position-${ticker.id}`}>Position: {ticker.position}</span>
                    <span 
                      className={`inline-flex items-center gap-1 ${ticker.backgroundColor} ${ticker.textColor} px-2 py-0.5 rounded text-xs`}
                      data-testid={`preview-ticker-${ticker.id}`}
                    >
                      Preview
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(ticker)}
                    data-testid={`button-edit-ticker-${ticker.id}`}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setTickerToDelete(ticker)}
                    data-testid={`button-delete-ticker-${ticker.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Dialog */}
        <Dialog open={isAddDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
          if (!open) {
            setIsAddDialogOpen(false);
            setIsEditDialogOpen(false);
            setEditingTicker(null);
            resetForm();
          }
        }}>
          <DialogContent className="sm:max-w-[600px]" data-testid="dialog-ticker-form">
            <DialogHeader>
              <DialogTitle data-testid="text-dialog-title">
                {isEditDialogOpen ? "Edit" : "Add"} Ticker Message
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="message" data-testid="label-message">Message *</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Enter your announcement message..."
                  className="mt-1"
                  rows={3}
                  data-testid="textarea-message"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="page" data-testid="label-page">Page</Label>
                  <Select value={formData.page} onValueChange={(value) => setFormData({ ...formData, page: value })}>
                    <SelectTrigger id="page" data-testid="select-page">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home" data-testid="select-page-home">Home</SelectItem>
                      <SelectItem value="about" data-testid="select-page-about">About</SelectItem>
                      <SelectItem value="events" data-testid="select-page-events">Events</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="speed" data-testid="label-speed">Speed (px/s)</Label>
                  <Input
                    id="speed"
                    type="number"
                    value={formData.speed}
                    onChange={(e) => setFormData({ ...formData, speed: parseInt(e.target.value) || 50 })}
                    min="10"
                    max="200"
                    className="mt-1"
                    data-testid="input-speed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="backgroundColor" data-testid="label-bg-color">Background Color</Label>
                  <Select value={formData.backgroundColor} onValueChange={(value) => setFormData({ ...formData, backgroundColor: value })}>
                    <SelectTrigger id="backgroundColor" data-testid="select-bg-color">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {backgroundColors.map((color) => (
                        <SelectItem key={color.value} value={color.value} data-testid={`select-bg-${color.value}`}>
                          <span className="flex items-center gap-2">
                            <span className={`w-4 h-4 rounded ${color.value}`}></span>
                            {color.label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="textColor" data-testid="label-text-color">Text Color</Label>
                  <Select value={formData.textColor} onValueChange={(value) => setFormData({ ...formData, textColor: value })}>
                    <SelectTrigger id="textColor" data-testid="select-text-color">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {textColors.map((color) => (
                        <SelectItem key={color.value} value={color.value} data-testid={`select-text-${color.value}`}>
                          {color.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="position" data-testid="label-position">Display Order</Label>
                  <Input
                    id="position"
                    type="number"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: parseInt(e.target.value) || 0 })}
                    min="0"
                    className="mt-1"
                    data-testid="input-position"
                  />
                </div>

                <div className="flex items-end">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="isActive"
                      checked={formData.isActive}
                      onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked as boolean })}
                      data-testid="checkbox-active"
                    />
                    <Label htmlFor="isActive" className="cursor-pointer" data-testid="label-active">Active</Label>
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div>
                <Label data-testid="label-preview">Preview</Label>
                <div 
                  className={`mt-2 p-3 rounded-md ${formData.backgroundColor} ${formData.textColor} text-center font-medium overflow-hidden`}
                  data-testid="preview-ticker-display"
                >
                  <div className="animate-pulse">
                    {formData.message || "Your message will appear here..."}
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setIsAddDialogOpen(false);
                setIsEditDialogOpen(false);
                setEditingTicker(null);
                resetForm();
              }} data-testid="button-cancel">
                Cancel
              </Button>
              <Button 
                onClick={handleSubmit} 
                disabled={addMutation.isPending || editMutation.isPending}
                data-testid="button-submit"
              >
                {addMutation.isPending || editMutation.isPending ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={!!tickerToDelete} onOpenChange={() => setTickerToDelete(null)}>
          <AlertDialogContent data-testid="dialog-delete-confirm">
            <AlertDialogHeader>
              <AlertDialogTitle data-testid="text-delete-title">Delete Ticker Message?</AlertDialogTitle>
              <AlertDialogDescription data-testid="text-delete-description">
                Are you sure you want to delete this ticker message? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setTickerToDelete(null)} data-testid="button-cancel-delete">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => tickerToDelete && deleteMutation.mutate(tickerToDelete.id)}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-testid="button-confirm-delete"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
}
