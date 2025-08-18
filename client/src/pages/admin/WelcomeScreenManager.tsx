import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Settings, MessageSquare, Plus, Edit2, Trash2, GripVertical, Play, Pause, Eye, EyeOff } from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface WelcomeSettings {
  id: number;
  isEnabled: boolean;
  animationDuration: number;
  quoteRotationSpeed: number;
  showParticles: boolean;
  showFloatingIcons: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: number;
}

interface WelcomeQuote {
  id: number;
  englishText: string;
  sanskritText: string;
  author: string;
  isActive: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: number;
}

interface SortableQuoteItemProps {
  quote: WelcomeQuote;
  onEdit: (quote: WelcomeQuote) => void;
  onDelete: (quote: WelcomeQuote) => void;
  onToggleActive: (quote: WelcomeQuote) => void;
}

function SortableQuoteItem({ quote, onEdit, onDelete, onToggleActive }: SortableQuoteItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: quote.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start gap-3">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab hover:cursor-grabbing mt-1 p-1 text-gray-400 hover:text-gray-600"
        >
          <GripVertical className="h-4 w-4" />
        </div>
        
        <div className="flex-1 space-y-2">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{quote.englishText}</p>
              <p className="text-sm text-amber-700 font-sanskrit mt-1">{quote.sanskritText}</p>
              <p className="text-xs text-gray-500 mt-1">— {quote.author}</p>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <Badge variant={quote.isActive ? "default" : "secondary"} className="text-xs">
                {quote.isActive ? "Active" : "Inactive"}
              </Badge>
              <span className="text-xs text-gray-400">#{quote.displayOrder}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 pt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onToggleActive(quote)}
              className="h-8 w-8 p-0"
            >
              {quote.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(quote)}
              className="h-8 w-8 p-0"
            >
              <Edit2 className="h-4 w-4" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Quote</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this spiritual quote? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDelete(quote)} className="bg-red-600 hover:bg-red-700">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WelcomeScreenManager() {
  const [editingQuote, setEditingQuote] = useState<WelcomeQuote | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newQuote, setNewQuote] = useState({
    englishText: "",
    sanskritText: "",
    author: "",
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Fetch welcome screen settings
  const { data: settings, isLoading: settingsLoading } = useQuery<WelcomeSettings>({
    queryKey: ["/api/welcome/settings"],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Fetch welcome screen quotes for admin
  const { data: quotes = [], isLoading: quotesLoading } = useQuery<WelcomeQuote[]>({
    queryKey: ["/api/admin/welcome/quotes"],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Update settings mutation
  const updateSettingsMutation = useMutation({
    mutationFn: async (updatedSettings: Partial<WelcomeSettings>) => {
      const response = await fetch("/api/admin/welcome/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedSettings),
      });

      if (!response.ok) {
        throw new Error("Failed to update welcome screen settings");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/welcome/settings"] });
      toast({
        title: "Settings Updated",
        description: "Welcome screen settings have been successfully updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Create quote mutation
  const createQuoteMutation = useMutation({
    mutationFn: async (quoteData: typeof newQuote) => {
      const response = await fetch("/api/admin/welcome/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...quoteData,
          displayOrder: quotes.length + 1,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create welcome quote");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/welcome/quotes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/welcome/quotes"] });
      setShowAddDialog(false);
      setNewQuote({ englishText: "", sanskritText: "", author: "" });
      toast({
        title: "Quote Added",
        description: "New spiritual quote has been successfully added.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update quote mutation
  const updateQuoteMutation = useMutation({
    mutationFn: async ({ id, ...quoteData }: WelcomeQuote) => {
      const response = await fetch(`/api/admin/welcome/quotes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quoteData),
      });

      if (!response.ok) {
        throw new Error("Failed to update welcome quote");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/welcome/quotes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/welcome/quotes"] });
      setEditingQuote(null);
      toast({
        title: "Quote Updated",
        description: "Spiritual quote has been successfully updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete quote mutation
  const deleteQuoteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/admin/welcome/quotes/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete welcome quote");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/welcome/quotes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/welcome/quotes"] });
      toast({
        title: "Quote Deleted",
        description: "Spiritual quote has been successfully deleted.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Reorder quotes mutation
  const reorderQuotesMutation = useMutation({
    mutationFn: async (reorderedQuotes: { id: number; displayOrder: number }[]) => {
      const response = await fetch("/api/admin/welcome/quotes/reorder", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reorderedQuotes }),
      });

      if (!response.ok) {
        throw new Error("Failed to reorder quotes");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/welcome/quotes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/welcome/quotes"] });
      toast({
        title: "Quotes Reordered",
        description: "Quote order has been successfully updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSettingsChange = (key: keyof WelcomeSettings, value: any) => {
    if (settings) {
      updateSettingsMutation.mutate({
        ...settings,
        [key]: value,
      });
    }
  };

  const handleAddQuote = () => {
    if (newQuote.englishText.trim() && newQuote.author.trim()) {
      createQuoteMutation.mutate(newQuote);
    }
  };

  const handleEditQuote = (quote: WelcomeQuote) => {
    setEditingQuote(quote);
  };

  const handleSaveEdit = () => {
    if (editingQuote && editingQuote.englishText.trim() && editingQuote.author.trim()) {
      updateQuoteMutation.mutate(editingQuote);
    }
  };

  const handleDeleteQuote = (quote: WelcomeQuote) => {
    deleteQuoteMutation.mutate(quote.id);
  };

  const handleToggleActive = (quote: WelcomeQuote) => {
    updateQuoteMutation.mutate({
      ...quote,
      isActive: !quote.isActive,
    });
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = quotes.findIndex((quote) => quote.id === active.id);
      const newIndex = quotes.findIndex((quote) => quote.id === over.id);

      const reorderedQuotes = arrayMove(quotes, oldIndex, newIndex);
      
      // Update display order
      const reorderedData = reorderedQuotes.map((quote, index) => ({
        id: quote.id,
        displayOrder: index + 1,
      }));

      reorderQuotesMutation.mutate(reorderedData);
    }
  };

  if (settingsLoading || quotesLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading welcome screen management...</span>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome Screen Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage the animated welcome screen settings and spiritual quotes
          </p>
        </div>
        <Badge variant="outline" className="px-3 py-1">
          {quotes.filter(q => q.isActive).length} Active Quotes
        </Badge>
      </div>

      <Tabs defaultValue="settings" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </TabsTrigger>
          <TabsTrigger value="quotes" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Spiritual Quotes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Welcome Screen Settings
              </CardTitle>
              <CardDescription>
                Configure the animated welcome screen behavior and visual effects
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {settings && (
                <>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="enabled">Enable Welcome Screen</Label>
                      <p className="text-sm text-muted-foreground">
                        Show animated welcome screen to first-time visitors
                      </p>
                    </div>
                    <Switch
                      id="enabled"
                      checked={settings.isEnabled}
                      onCheckedChange={(checked) => handleSettingsChange("isEnabled", checked)}
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="animation-duration">Animation Duration (ms)</Label>
                      <Input
                        id="animation-duration"
                        type="number"
                        value={settings.animationDuration}
                        onChange={(e) => handleSettingsChange("animationDuration", parseInt(e.target.value))}
                        min="1000"
                        max="10000"
                        step="500"
                        disabled={updateSettingsMutation.isPending}
                      />
                      <p className="text-sm text-muted-foreground">
                        Duration of welcome screen entrance animations
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quote-rotation">Quote Rotation Speed (ms)</Label>
                      <Input
                        id="quote-rotation"
                        type="number"
                        value={settings.quoteRotationSpeed}
                        onChange={(e) => handleSettingsChange("quoteRotationSpeed", parseInt(e.target.value))}
                        min="2000"
                        max="15000"
                        step="1000"
                        disabled={updateSettingsMutation.isPending}
                      />
                      <p className="text-sm text-muted-foreground">
                        Time between spiritual quote changes
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h4 className="font-medium">Visual Effects</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label htmlFor="particles">Show Particles</Label>
                          <p className="text-sm text-muted-foreground">
                            Display floating particle animation
                          </p>
                        </div>
                        <Switch
                          id="particles"
                          checked={settings.showParticles}
                          onCheckedChange={(checked) => handleSettingsChange("showParticles", checked)}
                          disabled={updateSettingsMutation.isPending}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label htmlFor="floating-icons">Show Floating Icons</Label>
                          <p className="text-sm text-muted-foreground">
                            Display spiritual symbols with motion
                          </p>
                        </div>
                        <Switch
                          id="floating-icons"
                          checked={settings.showFloatingIcons}
                          onCheckedChange={(checked) => handleSettingsChange("showFloatingIcons", checked)}
                          disabled={updateSettingsMutation.isPending}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quotes" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">Spiritual Quotes</h3>
              <p className="text-sm text-muted-foreground">
                Manage quotes displayed during the welcome screen animation
              </p>
            </div>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Quote
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Spiritual Quote</DialogTitle>
                  <DialogDescription>
                    Add an inspiring spiritual quote to display on the welcome screen
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="english-text">English Text</Label>
                    <Textarea
                      id="english-text"
                      placeholder="Enter the quote in English..."
                      value={newQuote.englishText}
                      onChange={(e) => setNewQuote({ ...newQuote, englishText: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sanskrit-text">Sanskrit Text</Label>
                    <Input
                      id="sanskrit-text"
                      placeholder="Sanskrit translation or equivalent..."
                      value={newQuote.sanskritText}
                      onChange={(e) => setNewQuote({ ...newQuote, sanskritText: e.target.value })}
                      className="font-sanskrit"
                    />
                  </div>
                  <div>
                    <Label htmlFor="author">Author</Label>
                    <Input
                      id="author"
                      placeholder="Source or author of the quote..."
                      value={newQuote.author}
                      onChange={(e) => setNewQuote({ ...newQuote, author: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddQuote}
                    disabled={!newQuote.englishText.trim() || !newQuote.author.trim() || createQuoteMutation.isPending}
                  >
                    {createQuoteMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Add Quote
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardContent className="p-6">
              {quotes.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No quotes found</h3>
                  <p className="text-gray-500 mb-4">Start by adding your first spiritual quote</p>
                  <Button onClick={() => setShowAddDialog(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Quote
                  </Button>
                </div>
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext items={quotes} strategy={verticalListSortingStrategy}>
                    <div className="space-y-3">
                      {quotes
                        .sort((a, b) => a.displayOrder - b.displayOrder)
                        .map((quote) => (
                          <SortableQuoteItem
                            key={quote.id}
                            quote={quote}
                            onEdit={handleEditQuote}
                            onDelete={handleDeleteQuote}
                            onToggleActive={handleToggleActive}
                          />
                        ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Quote Dialog */}
      <Dialog open={!!editingQuote} onOpenChange={(open) => !open && setEditingQuote(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Spiritual Quote</DialogTitle>
            <DialogDescription>
              Update the spiritual quote content and details
            </DialogDescription>
          </DialogHeader>
          {editingQuote && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-english-text">English Text</Label>
                <Textarea
                  id="edit-english-text"
                  value={editingQuote.englishText}
                  onChange={(e) => setEditingQuote({ ...editingQuote, englishText: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="edit-sanskrit-text">Sanskrit Text</Label>
                <Input
                  id="edit-sanskrit-text"
                  value={editingQuote.sanskritText}
                  onChange={(e) => setEditingQuote({ ...editingQuote, sanskritText: e.target.value })}
                  className="font-sanskrit"
                />
              </div>
              <div>
                <Label htmlFor="edit-author">Author</Label>
                <Input
                  id="edit-author"
                  value={editingQuote.author}
                  onChange={(e) => setEditingQuote({ ...editingQuote, author: e.target.value })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingQuote(null)}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              disabled={
                !editingQuote?.englishText.trim() ||
                !editingQuote?.author.trim() ||
                updateQuoteMutation.isPending
              }
            >
              {updateQuoteMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}