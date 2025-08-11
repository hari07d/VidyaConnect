import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Pencil, Trash2, PlusCircle, Image as ImageIcon, CheckCircle2, XCircle, Upload, LayoutGrid, Clock, Settings, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { FormattedImage } from "@/components/ui/formatted-image";
import {
  LiveStreamSettings,
  LiveStreamChannel,
  LiveStreamSchedule,
  LiveStreamDeity,
  InsertLiveStreamSettings,
  InsertLiveStreamChannel,
  InsertLiveStreamSchedule,
  InsertLiveStreamDeity
} from "@shared/schema";
import { withAdminAuth } from "@/lib/adminAuth";

// Helper function to convert YouTube watch URL to embed URL
const convertToEmbedUrl = (url: string): string => {
  if (!url) return url;
  
  // Check if it's already an embed URL
  if (url.includes('/embed/')) return url;
  
  // Convert YouTube watch URL to embed URL
  const youtubeRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/;
  const match = url.match(youtubeRegex);
  
  if (match && match[1]) {
    return `https://www.youtube.com/embed/${match[1]}`;
  }
  
  return url;
};

// Settings form data type
type LiveStreamSettingsFormData = {
  title: string;
  description: string;
  headerTitle: string;
  headerSubtitle: string;
  mainChannelUrl: string;
  isActive: boolean;
};

// Channel form data type
type LiveStreamChannelFormData = {
  settingsId: number;
  name: string;
  url: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  isActive: boolean;
};

// Schedule form data type
type LiveStreamScheduleFormData = {
  settingsId: number;
  title: string;
  time: string;
  description: string;
  type: string;
  order: number;
};

// Deity form data type
type LiveStreamDeityFormData = {
  settingsId: number;
  name: string;
  imagePath: string;
  description: string;
  position: string;
  order: number;
  isActive: boolean;
};

function LiveStreamManager() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("settings");

  // Dialog states
  const [isAddSettingsDialogOpen, setIsAddSettingsDialogOpen] = useState(false);
  const [isEditSettingsDialogOpen, setIsEditSettingsDialogOpen] = useState(false);
  const [isDeleteSettingsDialogOpen, setIsDeleteSettingsDialogOpen] = useState(false);
  
  const [isAddChannelDialogOpen, setIsAddChannelDialogOpen] = useState(false);
  const [isEditChannelDialogOpen, setIsEditChannelDialogOpen] = useState(false);
  const [isDeleteChannelDialogOpen, setIsDeleteChannelDialogOpen] = useState(false);
  
  const [isAddScheduleDialogOpen, setIsAddScheduleDialogOpen] = useState(false);
  const [isEditScheduleDialogOpen, setIsEditScheduleDialogOpen] = useState(false);
  const [isDeleteScheduleDialogOpen, setIsDeleteScheduleDialogOpen] = useState(false);
  
  const [isAddDeityDialogOpen, setIsAddDeityDialogOpen] = useState(false);
  const [isEditDeityDialogOpen, setIsEditDeityDialogOpen] = useState(false);
  const [isDeleteDeityDialogOpen, setIsDeleteDeityDialogOpen] = useState(false);

  // Selected item states
  const [selectedSettings, setSelectedSettings] = useState<LiveStreamSettings | null>(null);
  const [selectedChannel, setSelectedChannel] = useState<LiveStreamChannel | null>(null);
  const [selectedSchedule, setSelectedSchedule] = useState<LiveStreamSchedule | null>(null);
  const [selectedDeity, setSelectedDeity] = useState<LiveStreamDeity | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Form data states
  const [settingsFormData, setSettingsFormData] = useState<LiveStreamSettingsFormData>({
    title: "",
    description: "",
    headerTitle: "",
    headerSubtitle: "",
    mainChannelUrl: "",
    isActive: true
  });

  const [channelFormData, setChannelFormData] = useState<LiveStreamChannelFormData>({
    settingsId: 0,
    name: "",
    url: "",
    description: "",
    icon: "video",
    color: "#FF5722",
    order: 0,
    isActive: true
  });

  const [scheduleFormData, setScheduleFormData] = useState<LiveStreamScheduleFormData>({
    settingsId: 0,
    title: "",
    time: "",
    description: "",
    type: "daily",
    order: 0
  });

  const [deityFormData, setDeityFormData] = useState<LiveStreamDeityFormData>({
    settingsId: 0,
    name: "",
    imagePath: "",
    description: "",
    position: "right",
    order: 0,
    isActive: true
  });

  // Function to upload a file and get back a URL
  const uploadFile = async (file: File): Promise<string> => {
    try {
      // Create a FormData object to send the file
      const formData = new FormData();
      formData.append('file', file);
      
      // Upload the file using fetch API
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to upload file');
      }
      
      const data = await response.json();
      return data.url; // Return the URL of the uploaded file
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  };

  // Fetch active LiveStream settings
  const { data: activeSettings, isLoading: isLoadingSettings } = useQuery<LiveStreamSettings>({
    queryKey: ["/api/livestream/settings", { active: true }],
    queryFn: async () => {
      const res = await fetch("/api/livestream/settings?active=true");
      if (!res.ok) {
        if (res.status === 404) {
          // No active settings is a valid state
          return null;
        }
        throw new Error("Failed to fetch LiveStream settings");
      }
      return res.json();
    },
  });

  // Fetch channels based on selected settings
  const { data: channels = [], isLoading: isLoadingChannels } = useQuery<LiveStreamChannel[]>({
    queryKey: ["/api/livestream/channels", activeSettings?.id],
    queryFn: async () => {
      if (!activeSettings?.id) return [];
      const res = await fetch(`/api/livestream/channels?settingsId=${activeSettings.id}`);
      if (!res.ok) throw new Error("Failed to fetch LiveStream channels");
      return res.json();
    },
    enabled: !!activeSettings?.id,
  });

  // Fetch schedules based on selected settings
  const { data: schedules = [], isLoading: isLoadingSchedules } = useQuery<LiveStreamSchedule[]>({
    queryKey: ["/api/livestream/schedules", activeSettings?.id],
    queryFn: async () => {
      if (!activeSettings?.id) return [];
      const res = await fetch(`/api/livestream/schedules?settingsId=${activeSettings.id}`);
      if (!res.ok) throw new Error("Failed to fetch LiveStream schedules");
      return res.json();
    },
    enabled: !!activeSettings?.id,
  });

  // Fetch deities based on selected settings
  const { data: deities = [], isLoading: isLoadingDeities } = useQuery<LiveStreamDeity[]>({
    queryKey: ["/api/livestream/deities", activeSettings?.id],
    queryFn: async () => {
      if (!activeSettings?.id) return [];
      const res = await fetch(`/api/livestream/deities?settingsId=${activeSettings.id}`);
      if (!res.ok) throw new Error("Failed to fetch LiveStream deities");
      return res.json();
    },
    enabled: !!activeSettings?.id,
  });

  // Settings mutations
  const createSettingsMutation = useMutation({
    mutationFn: async (data: InsertLiveStreamSettings) => {
      // Convert mainChannelUrl to embed format
      const processedData = {
        ...data,
        mainChannelUrl: convertToEmbedUrl(data.mainChannelUrl)
      };
      const res = await apiRequest("POST", "/api/admin/livestream/settings", processedData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/settings"] });
      toast({
        title: "Success",
        description: "LiveStream settings created successfully",
      });
      setIsAddSettingsDialogOpen(false);
      resetSettingsForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to create LiveStream settings: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertLiveStreamSettings> }) => {
      // Convert mainChannelUrl to embed format if provided
      const processedData = {
        ...data,
        ...(data.mainChannelUrl && { mainChannelUrl: convertToEmbedUrl(data.mainChannelUrl) })
      };
      const res = await apiRequest("PUT", `/api/admin/livestream/settings/${id}`, processedData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/settings"] });
      toast({
        title: "Success",
        description: "LiveStream settings updated successfully",
      });
      setIsEditSettingsDialogOpen(false);
      setSelectedSettings(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to update LiveStream settings: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const deleteSettingsMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/livestream/settings/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/settings"] });
      toast({
        title: "Success",
        description: "LiveStream settings deleted successfully",
      });
      setIsDeleteSettingsDialogOpen(false);
      setSelectedSettings(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to delete LiveStream settings: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Channel mutations
  const createChannelMutation = useMutation({
    mutationFn: async (data: InsertLiveStreamChannel) => {
      // Convert url to embed format
      const processedData = {
        ...data,
        url: convertToEmbedUrl(data.url)
      };
      const res = await apiRequest("POST", "/api/admin/livestream/channels", processedData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/channels"] });
      toast({
        title: "Success",
        description: "Channel created successfully",
      });
      setIsAddChannelDialogOpen(false);
      resetChannelForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to create channel: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const updateChannelMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertLiveStreamChannel> }) => {
      // Convert url to embed format if provided
      const processedData = {
        ...data,
        ...(data.url && { url: convertToEmbedUrl(data.url) })
      };
      const res = await apiRequest("PUT", `/api/admin/livestream/channels/${id}`, processedData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/channels"] });
      toast({
        title: "Success",
        description: "Channel updated successfully",
      });
      setIsEditChannelDialogOpen(false);
      setSelectedChannel(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to update channel: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const deleteChannelMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/livestream/channels/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/channels"] });
      toast({
        title: "Success",
        description: "Channel deleted successfully",
      });
      setIsDeleteChannelDialogOpen(false);
      setSelectedChannel(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to delete channel: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Schedule mutations
  const createScheduleMutation = useMutation({
    mutationFn: async (data: InsertLiveStreamSchedule) => {
      const res = await apiRequest("POST", "/api/admin/livestream/schedules", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/schedules"] });
      toast({
        title: "Success",
        description: "Schedule created successfully",
      });
      setIsAddScheduleDialogOpen(false);
      resetScheduleForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to create schedule: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const updateScheduleMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertLiveStreamSchedule> }) => {
      const res = await apiRequest("PUT", `/api/admin/livestream/schedules/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/schedules"] });
      toast({
        title: "Success",
        description: "Schedule updated successfully",
      });
      setIsEditScheduleDialogOpen(false);
      setSelectedSchedule(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to update schedule: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const deleteScheduleMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/livestream/schedules/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/schedules"] });
      toast({
        title: "Success",
        description: "Schedule deleted successfully",
      });
      setIsDeleteScheduleDialogOpen(false);
      setSelectedSchedule(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to delete schedule: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Deity mutations
  const createDeityMutation = useMutation({
    mutationFn: async (data: InsertLiveStreamDeity) => {
      const res = await apiRequest("POST", "/api/admin/livestream/deities", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/deities"] });
      toast({
        title: "Success",
        description: "Deity created successfully",
      });
      setIsAddDeityDialogOpen(false);
      resetDeityForm();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to create deity: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const updateDeityMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertLiveStreamDeity> }) => {
      const res = await apiRequest("PUT", `/api/admin/livestream/deities/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/deities"] });
      toast({
        title: "Success",
        description: "Deity updated successfully",
      });
      setIsEditDeityDialogOpen(false);
      setSelectedDeity(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to update deity: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const deleteDeityMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/livestream/deities/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/livestream/deities"] });
      toast({
        title: "Success",
        description: "Deity deleted successfully",
      });
      setIsDeleteDeityDialogOpen(false);
      setSelectedDeity(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: `Failed to delete deity: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Form handlers
  // Settings form handlers
  const handleSettingsInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettingsFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSettingsCheckboxChange = (checked: boolean) => {
    setSettingsFormData((prev) => ({ ...prev, isActive: checked }));
  };

  const resetSettingsForm = () => {
    setSettingsFormData({
      title: "",
      description: "",
      headerTitle: "",
      headerSubtitle: "",
      mainChannelUrl: "",
      isActive: true
    });
  };

  // Channel form handlers
  const handleChannelInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setChannelFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleChannelNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setChannelFormData((prev) => ({ ...prev, [name]: parseInt(value) || 0 }));
  };

  const handleChannelCheckboxChange = (checked: boolean) => {
    setChannelFormData((prev) => ({ ...prev, isActive: checked }));
  };

  const handleChannelSelectChange = (name: string, value: string) => {
    setChannelFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetChannelForm = () => {
    setChannelFormData({
      settingsId: activeSettings?.id || 0,
      name: "",
      url: "",
      description: "",
      icon: "video",
      color: "#FF5722",
      order: channels.length,
      isActive: true
    });
  };

  // Schedule form handlers
  const handleScheduleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setScheduleFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleScheduleNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setScheduleFormData((prev) => ({ ...prev, [name]: parseInt(value) || 0 }));
  };

  const handleScheduleSelectChange = (name: string, value: string) => {
    setScheduleFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetScheduleForm = () => {
    setScheduleFormData({
      settingsId: activeSettings?.id || 0,
      title: "",
      time: "",
      description: "",
      type: "daily",
      order: schedules.length
    });
  };

  // Deity form handlers
  const handleDeityInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDeityFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDeityNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDeityFormData((prev) => ({ ...prev, [name]: parseInt(value) || 0 }));
  };

  const handleDeityCheckboxChange = (checked: boolean) => {
    setDeityFormData((prev) => ({ ...prev, isActive: checked }));
  };

  const handleDeitySelectChange = (name: string, value: string) => {
    setDeityFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetDeityForm = () => {
    setDeityFormData({
      settingsId: activeSettings?.id || 0,
      name: "",
      imagePath: "",
      description: "",
      position: "right",
      order: deities.length,
      isActive: true
    });
    setSelectedFile(null);
  };

  // Form submission handlers
  const handleAddSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createSettingsMutation.mutate(settingsFormData);
  };

  const handleEditSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSettings) return;
    updateSettingsMutation.mutate({ id: selectedSettings.id, data: settingsFormData });
  };

  const handleDeleteSettings = () => {
    if (!selectedSettings) return;
    deleteSettingsMutation.mutate(selectedSettings.id);
  };

  const handleAddChannelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createChannelMutation.mutate({
      ...channelFormData,
      settingsId: activeSettings?.id || 0
    });
  };

  const handleEditChannelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChannel) return;
    updateChannelMutation.mutate({ 
      id: selectedChannel.id, 
      data: channelFormData 
    });
  };

  const handleDeleteChannel = () => {
    if (!selectedChannel) return;
    deleteChannelMutation.mutate(selectedChannel.id);
  };

  const handleAddScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createScheduleMutation.mutate({
      ...scheduleFormData,
      settingsId: activeSettings?.id || 0
    });
  };

  const handleEditScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchedule) return;
    updateScheduleMutation.mutate({ 
      id: selectedSchedule.id, 
      data: scheduleFormData 
    });
  };

  const handleDeleteSchedule = () => {
    if (!selectedSchedule) return;
    deleteScheduleMutation.mutate(selectedSchedule.id);
  };

  const handleAddDeitySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // If a file was selected, upload it first
      let imagePath = deityFormData.imagePath;
      if (selectedFile) {
        try {
          // Upload the file to the server
          imagePath = await uploadFile(selectedFile);
          console.log('File uploaded successfully:', imagePath);
        } catch (error) {
          console.error('Error uploading file:', error);
          throw new Error('Failed to upload image file');
        }
      }
      
      createDeityMutation.mutate({
        ...deityFormData,
        imagePath,
        settingsId: activeSettings?.id || 0
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload image",
        variant: "destructive",
      });
    }
  };

  const handleEditDeitySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDeity) return;
    
    try {
      // If a file was selected, upload it first
      let imagePath = deityFormData.imagePath;
      if (selectedFile) {
        try {
          // Upload the file to the server
          imagePath = await uploadFile(selectedFile);
          console.log('File uploaded successfully:', imagePath);
        } catch (error) {
          console.error('Error uploading file:', error);
          throw new Error('Failed to upload image file');
        }
      }
      
      updateDeityMutation.mutate({ 
        id: selectedDeity.id, 
        data: {
          ...deityFormData,
          imagePath,
        }
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload image",
        variant: "destructive",
      });
    }
  };

  const handleDeleteDeity = () => {
    if (!selectedDeity) return;
    deleteDeityMutation.mutate(selectedDeity.id);
  };

  // Dialog opener functions
  const openEditSettingsDialog = (settings: LiveStreamSettings) => {
    setSelectedSettings(settings);
    setSettingsFormData({
      title: settings.title,
      description: settings.description,
      headerTitle: settings.headerTitle,
      headerSubtitle: settings.headerSubtitle,
      mainChannelUrl: settings.mainChannelUrl,
      isActive: settings.isActive
    });
    setIsEditSettingsDialogOpen(true);
  };

  const openDeleteSettingsDialog = (settings: LiveStreamSettings) => {
    setSelectedSettings(settings);
    setIsDeleteSettingsDialogOpen(true);
  };

  const openEditChannelDialog = (channel: LiveStreamChannel) => {
    setSelectedChannel(channel);
    setChannelFormData({
      settingsId: channel.settingsId,
      name: channel.name,
      url: channel.url,
      description: channel.description,
      icon: channel.icon,
      color: channel.color,
      order: channel.order,
      isActive: channel.isActive
    });
    setIsEditChannelDialogOpen(true);
  };

  const openDeleteChannelDialog = (channel: LiveStreamChannel) => {
    setSelectedChannel(channel);
    setIsDeleteChannelDialogOpen(true);
  };

  const openEditScheduleDialog = (schedule: LiveStreamSchedule) => {
    setSelectedSchedule(schedule);
    setScheduleFormData({
      settingsId: schedule.settingsId,
      title: schedule.title,
      time: schedule.time,
      description: schedule.description,
      type: schedule.type,
      order: schedule.order
    });
    setIsEditScheduleDialogOpen(true);
  };

  const openDeleteScheduleDialog = (schedule: LiveStreamSchedule) => {
    setSelectedSchedule(schedule);
    setIsDeleteScheduleDialogOpen(true);
  };

  const openEditDeityDialog = (deity: LiveStreamDeity) => {
    setSelectedDeity(deity);
    setDeityFormData({
      settingsId: deity.settingsId,
      name: deity.name,
      imagePath: deity.imagePath,
      description: deity.description,
      position: deity.position,
      order: deity.order,
      isActive: deity.isActive
    });
    setIsEditDeityDialogOpen(true);
  };

  const openDeleteDeityDialog = (deity: LiveStreamDeity) => {
    setSelectedDeity(deity);
    setIsDeleteDeityDialogOpen(true);
  };

  // Table columns
  const channelColumns = [
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "description",
      header: "Description",
    },
    {
      accessorKey: "url",
      header: "URL",
      cell: ({ row }: any) => (
        <div className="max-w-[200px] truncate" title={row.original.url}>
          {row.original.url}
        </div>
      ),
    },
    {
      accessorKey: "order",
      header: "Order",
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }: any) => (
        <div className="flex items-center">
          {row.original.isActive ? (
            <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
          ) : (
            <XCircle className="mr-2 h-4 w-4 text-red-500" />
          )}
          {row.original.isActive ? "Active" : "Inactive"}
        </div>
      ),
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <Pencil className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openEditChannelDialog(row.original)}>Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={() => openDeleteChannelDialog(row.original)}>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const scheduleColumns = [
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "time",
      header: "Time",
    },
    {
      accessorKey: "description",
      header: "Description",
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }: any) => (
        <div className="capitalize">{row.original.type}</div>
      ),
    },
    {
      accessorKey: "order",
      header: "Order",
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <Pencil className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openEditScheduleDialog(row.original)}>Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={() => openDeleteScheduleDialog(row.original)}>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const deityColumns = [
    {
      accessorKey: "imagePath",
      header: "Image",
      cell: ({ row }: any) => (
        <div className="flex justify-center">
          <div className="relative h-12 w-12 overflow-hidden rounded-md border">
            {row.original.imagePath ? (
              <FormattedImage
                src={row.original.imagePath}
                alt={row.original.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-muted">
                <ImageIcon className="h-6 w-6 text-muted-foreground" />
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }: any) => (
        <div className="max-w-[200px] truncate" title={row.original.description}>
          {row.original.description}
        </div>
      ),
    },
    {
      accessorKey: "position",
      header: "Position",
      cell: ({ row }: any) => (
        <div className="capitalize">{row.original.position}</div>
      ),
    },
    {
      accessorKey: "order",
      header: "Order",
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }: any) => (
        <div className="flex items-center">
          {row.original.isActive ? (
            <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
          ) : (
            <XCircle className="mr-2 h-4 w-4 text-red-500" />
          )}
          {row.original.isActive ? "Active" : "Inactive"}
        </div>
      ),
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <Pencil className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openEditDeityDialog(row.original)}>Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={() => openDeleteDeityDialog(row.original)}>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="container mx-auto p-4">
      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl">LiveStream Management</CardTitle>
            <CardDescription>
              Manage temple livestream settings, channels, schedules, and deities
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="settings" className="flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </TabsTrigger>
              <TabsTrigger value="channels" className="flex items-center">
                <LayoutGrid className="mr-2 h-4 w-4" />
                Channels
              </TabsTrigger>
              <TabsTrigger value="schedules" className="flex items-center">
                <Clock className="mr-2 h-4 w-4" />
                Schedules
              </TabsTrigger>
              <TabsTrigger value="deities" className="flex items-center">
                <Users className="mr-2 h-4 w-4" />
                Deities
              </TabsTrigger>
            </TabsList>

            {/* Settings Tab */}
            <TabsContent value="settings">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">LiveStream Settings</h3>
                {!activeSettings && (
                  <Button onClick={() => setIsAddSettingsDialogOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Settings
                  </Button>
                )}
              </div>

              {isLoadingSettings ? (
                <div className="flex justify-center py-8">Loading...</div>
              ) : activeSettings ? (
                <div className="border rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-medium mb-1">Title</h4>
                      <p className="text-muted-foreground">{activeSettings.title}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Status</h4>
                      <div className="flex items-center">
                        {activeSettings.isActive ? (
                          <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="mr-2 h-4 w-4 text-red-500" />
                        )}
                        {activeSettings.isActive ? "Active" : "Inactive"}
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="font-medium mb-1">Description</h4>
                      <p className="text-muted-foreground">{activeSettings.description}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Header Title</h4>
                      <p className="text-muted-foreground">{activeSettings.headerTitle}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Header Subtitle</h4>
                      <p className="text-muted-foreground">{activeSettings.headerSubtitle}</p>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="font-medium mb-1">Main Channel URL</h4>
                      <p className="text-muted-foreground break-all">{activeSettings.mainChannelUrl}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" onClick={() => openEditSettingsDialog(activeSettings)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="destructive" onClick={() => openDeleteSettingsDialog(activeSettings)}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 border rounded-lg">
                  <p className="text-muted-foreground mb-4">No LiveStream settings found. Create one to get started.</p>
                  <Button onClick={() => setIsAddSettingsDialogOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Settings
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Channels Tab */}
            <TabsContent value="channels">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">Channels</h3>
                {activeSettings ? (
                  <Button onClick={() => {
                    setChannelFormData(prev => ({ ...prev, settingsId: activeSettings.id }));
                    setIsAddChannelDialogOpen(true);
                  }}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Channel
                  </Button>
                ) : (
                  <Button disabled>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Channel
                  </Button>
                )}
              </div>

              {!activeSettings ? (
                <div className="text-center py-8 border rounded-lg">
                  <p className="text-muted-foreground">Please create LiveStream settings first</p>
                </div>
              ) : isLoadingChannels ? (
                <div className="flex justify-center py-8">Loading...</div>
              ) : channels.length > 0 ? (
                <DataTable columns={channelColumns} data={channels} />
              ) : (
                <div className="text-center py-8 border rounded-lg">
                  <p className="text-muted-foreground mb-4">No channels found. Add one to get started.</p>
                  <Button onClick={() => {
                    setChannelFormData(prev => ({ ...prev, settingsId: activeSettings.id }));
                    setIsAddChannelDialogOpen(true);
                  }}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Channel
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Schedules Tab */}
            <TabsContent value="schedules">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">Schedules</h3>
                {activeSettings ? (
                  <Button onClick={() => {
                    setScheduleFormData(prev => ({ ...prev, settingsId: activeSettings.id }));
                    setIsAddScheduleDialogOpen(true);
                  }}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Schedule
                  </Button>
                ) : (
                  <Button disabled>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Schedule
                  </Button>
                )}
              </div>

              {!activeSettings ? (
                <div className="text-center py-8 border rounded-lg">
                  <p className="text-muted-foreground">Please create LiveStream settings first</p>
                </div>
              ) : isLoadingSchedules ? (
                <div className="flex justify-center py-8">Loading...</div>
              ) : schedules.length > 0 ? (
                <DataTable columns={scheduleColumns} data={schedules} />
              ) : (
                <div className="text-center py-8 border rounded-lg">
                  <p className="text-muted-foreground mb-4">No schedules found. Add one to get started.</p>
                  <Button onClick={() => {
                    setScheduleFormData(prev => ({ ...prev, settingsId: activeSettings.id }));
                    setIsAddScheduleDialogOpen(true);
                  }}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Schedule
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Deities Tab */}
            <TabsContent value="deities">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium">Deities</h3>
                {activeSettings ? (
                  <Button onClick={() => {
                    setDeityFormData(prev => ({ ...prev, settingsId: activeSettings.id }));
                    setIsAddDeityDialogOpen(true);
                  }}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Deity
                  </Button>
                ) : (
                  <Button disabled>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Deity
                  </Button>
                )}
              </div>

              {!activeSettings ? (
                <div className="text-center py-8 border rounded-lg">
                  <p className="text-muted-foreground">Please create LiveStream settings first</p>
                </div>
              ) : isLoadingDeities ? (
                <div className="flex justify-center py-8">Loading...</div>
              ) : deities.length > 0 ? (
                <DataTable columns={deityColumns} data={deities} />
              ) : (
                <div className="text-center py-8 border rounded-lg">
                  <p className="text-muted-foreground mb-4">No deities found. Add one to get started.</p>
                  <Button onClick={() => {
                    setDeityFormData(prev => ({ ...prev, settingsId: activeSettings.id }));
                    setIsAddDeityDialogOpen(true);
                  }}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Deity
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Add Settings Dialog */}
      <Dialog open={isAddSettingsDialogOpen} onOpenChange={setIsAddSettingsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create LiveStream Settings</DialogTitle>
            <DialogDescription>Create settings for the temple livestream</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddSettingsSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={settingsFormData.title}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={settingsFormData.description}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="headerTitle">Header Title</Label>
                <Input
                  id="headerTitle"
                  name="headerTitle"
                  value={settingsFormData.headerTitle}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="headerSubtitle">Header Subtitle</Label>
                <Input
                  id="headerSubtitle"
                  name="headerSubtitle"
                  value={settingsFormData.headerSubtitle}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mainChannelUrl">Main Channel URL</Label>
                <Input
                  id="mainChannelUrl"
                  name="mainChannelUrl"
                  value={settingsFormData.mainChannelUrl}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  checked={settingsFormData.isActive}
                  onCheckedChange={handleSettingsCheckboxChange}
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddSettingsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Create</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Settings Dialog */}
      <Dialog open={isEditSettingsDialogOpen} onOpenChange={setIsEditSettingsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit LiveStream Settings</DialogTitle>
            <DialogDescription>Update settings for the temple livestream</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditSettingsSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  name="title"
                  value={settingsFormData.title}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  name="description"
                  value={settingsFormData.description}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-headerTitle">Header Title</Label>
                <Input
                  id="edit-headerTitle"
                  name="headerTitle"
                  value={settingsFormData.headerTitle}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-headerSubtitle">Header Subtitle</Label>
                <Input
                  id="edit-headerSubtitle"
                  name="headerSubtitle"
                  value={settingsFormData.headerSubtitle}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-mainChannelUrl">Main Channel URL</Label>
                <Input
                  id="edit-mainChannelUrl"
                  name="mainChannelUrl"
                  value={settingsFormData.mainChannelUrl}
                  onChange={handleSettingsInputChange}
                  required
                />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="edit-isActive"
                  checked={settingsFormData.isActive}
                  onCheckedChange={handleSettingsCheckboxChange}
                />
                <Label htmlFor="edit-isActive">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditSettingsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Update</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Settings Dialog */}
      <Dialog open={isDeleteSettingsDialogOpen} onOpenChange={setIsDeleteSettingsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete LiveStream Settings</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the settings "{selectedSettings?.title}"? This will also delete all related channels, schedules, and deities.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteSettingsDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteSettings}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Channel Dialog */}
      <Dialog open={isAddChannelDialogOpen} onOpenChange={setIsAddChannelDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add Channel</DialogTitle>
            <DialogDescription>Add a new channel to the livestream</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddChannelSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="channel-name">Name</Label>
                <Input
                  id="channel-name"
                  name="name"
                  value={channelFormData.name}
                  onChange={handleChannelInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="channel-url">URL</Label>
                <Input
                  id="channel-url"
                  name="url"
                  value={channelFormData.url}
                  onChange={handleChannelInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="channel-description">Description</Label>
                <Textarea
                  id="channel-description"
                  name="description"
                  value={channelFormData.description}
                  onChange={handleChannelInputChange}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="channel-icon">Icon</Label>
                  <Select value={channelFormData.icon} onValueChange={(value) => handleChannelSelectChange("icon", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an icon" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="temple">Temple</SelectItem>
                      <SelectItem value="calendar">Calendar</SelectItem>
                      <SelectItem value="users">Users</SelectItem>
                      <SelectItem value="music">Music</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="channel-color">Color</Label>
                  <Input
                    id="channel-color"
                    name="color"
                    type="color"
                    value={channelFormData.color}
                    onChange={handleChannelInputChange}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="channel-order">Order</Label>
                  <Input
                    id="channel-order"
                    name="order"
                    type="number"
                    min="0"
                    value={channelFormData.order}
                    onChange={handleChannelNumberInputChange}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2 self-end">
                  <Checkbox
                    id="channel-isActive"
                    checked={channelFormData.isActive}
                    onCheckedChange={handleChannelCheckboxChange}
                  />
                  <Label htmlFor="channel-isActive">Active</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddChannelDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Channel Dialog */}
      <Dialog open={isEditChannelDialogOpen} onOpenChange={setIsEditChannelDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Channel</DialogTitle>
            <DialogDescription>Update channel information</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditChannelSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-channel-name">Name</Label>
                <Input
                  id="edit-channel-name"
                  name="name"
                  value={channelFormData.name}
                  onChange={handleChannelInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-channel-url">URL</Label>
                <Input
                  id="edit-channel-url"
                  name="url"
                  value={channelFormData.url}
                  onChange={handleChannelInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-channel-description">Description</Label>
                <Textarea
                  id="edit-channel-description"
                  name="description"
                  value={channelFormData.description}
                  onChange={handleChannelInputChange}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-channel-icon">Icon</Label>
                  <Select value={channelFormData.icon} onValueChange={(value) => handleChannelSelectChange("icon", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an icon" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="temple">Temple</SelectItem>
                      <SelectItem value="calendar">Calendar</SelectItem>
                      <SelectItem value="users">Users</SelectItem>
                      <SelectItem value="music">Music</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-channel-color">Color</Label>
                  <Input
                    id="edit-channel-color"
                    name="color"
                    type="color"
                    value={channelFormData.color}
                    onChange={handleChannelInputChange}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-channel-order">Order</Label>
                  <Input
                    id="edit-channel-order"
                    name="order"
                    type="number"
                    min="0"
                    value={channelFormData.order}
                    onChange={handleChannelNumberInputChange}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2 self-end">
                  <Checkbox
                    id="edit-channel-isActive"
                    checked={channelFormData.isActive}
                    onCheckedChange={handleChannelCheckboxChange}
                  />
                  <Label htmlFor="edit-channel-isActive">Active</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditChannelDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Update</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Channel Dialog */}
      <Dialog open={isDeleteChannelDialogOpen} onOpenChange={setIsDeleteChannelDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Channel</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the channel "{selectedChannel?.name}"?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteChannelDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteChannel}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Schedule Dialog */}
      <Dialog open={isAddScheduleDialogOpen} onOpenChange={setIsAddScheduleDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add Schedule</DialogTitle>
            <DialogDescription>Add a new schedule to the livestream</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddScheduleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="schedule-title">Title</Label>
                <Input
                  id="schedule-title"
                  name="title"
                  value={scheduleFormData.title}
                  onChange={handleScheduleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="schedule-time">Time</Label>
                <Input
                  id="schedule-time"
                  name="time"
                  value={scheduleFormData.time}
                  onChange={handleScheduleInputChange}
                  required
                  placeholder="e.g. 7:00 AM"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="schedule-description">Description</Label>
                <Textarea
                  id="schedule-description"
                  name="description"
                  value={scheduleFormData.description}
                  onChange={handleScheduleInputChange}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="schedule-type">Type</Label>
                  <Select value={scheduleFormData.type} onValueChange={(value) => handleScheduleSelectChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="special">Special</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="schedule-order">Order</Label>
                  <Input
                    id="schedule-order"
                    name="order"
                    type="number"
                    min="0"
                    value={scheduleFormData.order}
                    onChange={handleScheduleNumberInputChange}
                    required
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddScheduleDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Schedule Dialog */}
      <Dialog open={isEditScheduleDialogOpen} onOpenChange={setIsEditScheduleDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Schedule</DialogTitle>
            <DialogDescription>Update schedule information</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditScheduleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-schedule-title">Title</Label>
                <Input
                  id="edit-schedule-title"
                  name="title"
                  value={scheduleFormData.title}
                  onChange={handleScheduleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-schedule-time">Time</Label>
                <Input
                  id="edit-schedule-time"
                  name="time"
                  value={scheduleFormData.time}
                  onChange={handleScheduleInputChange}
                  required
                  placeholder="e.g. 7:00 AM"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-schedule-description">Description</Label>
                <Textarea
                  id="edit-schedule-description"
                  name="description"
                  value={scheduleFormData.description}
                  onChange={handleScheduleInputChange}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-schedule-type">Type</Label>
                  <Select value={scheduleFormData.type} onValueChange={(value) => handleScheduleSelectChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="special">Special</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-schedule-order">Order</Label>
                  <Input
                    id="edit-schedule-order"
                    name="order"
                    type="number"
                    min="0"
                    value={scheduleFormData.order}
                    onChange={handleScheduleNumberInputChange}
                    required
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditScheduleDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Update</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Schedule Dialog */}
      <Dialog open={isDeleteScheduleDialogOpen} onOpenChange={setIsDeleteScheduleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Schedule</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the schedule "{selectedSchedule?.title}"?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteScheduleDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteSchedule}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Deity Dialog */}
      <Dialog open={isAddDeityDialogOpen} onOpenChange={setIsAddDeityDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add Deity</DialogTitle>
            <DialogDescription>Add a new deity to the livestream</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddDeitySubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="deity-name">Name</Label>
                <Input
                  id="deity-name"
                  name="name"
                  value={deityFormData.name}
                  onChange={handleDeityInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="deity-image">Image</Label>
                <div className="border border-input p-2 rounded-md">
                  <Input
                    id="deity-image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFile(file);
                        // Create URL for preview
                        const imageUrl = URL.createObjectURL(file);
                        setDeityFormData((prev) => ({ ...prev, imagePath: imageUrl }));
                      }
                    }}
                  />
                </div>
                {deityFormData.imagePath && (
                  <div className="mt-2">
                    <p className="text-sm text-muted-foreground mb-1">Preview:</p>
                    <div className="relative h-32 w-full overflow-hidden rounded-md border">
                      <FormattedImage 
                        src={deityFormData.imagePath} 
                        alt="Preview" 
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="deity-description">Description</Label>
                <Textarea
                  id="deity-description"
                  name="description"
                  value={deityFormData.description}
                  onChange={handleDeityInputChange}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="deity-position">Position</Label>
                  <Select value={deityFormData.position} onValueChange={(value) => handleDeitySelectChange("position", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a position" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="left">Left</SelectItem>
                      <SelectItem value="right">Right</SelectItem>
                      <SelectItem value="center">Center</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="deity-order">Order</Label>
                  <Input
                    id="deity-order"
                    name="order"
                    type="number"
                    min="0"
                    value={deityFormData.order}
                    onChange={handleDeityNumberInputChange}
                    required
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="deity-isActive"
                  checked={deityFormData.isActive}
                  onCheckedChange={handleDeityCheckboxChange}
                />
                <Label htmlFor="deity-isActive">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsAddDeityDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Deity Dialog */}
      <Dialog open={isEditDeityDialogOpen} onOpenChange={setIsEditDeityDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Deity</DialogTitle>
            <DialogDescription>Update deity information</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditDeitySubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-deity-name">Name</Label>
                <Input
                  id="edit-deity-name"
                  name="name"
                  value={deityFormData.name}
                  onChange={handleDeityInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-deity-image">Image</Label>
                <div className="border border-input p-2 rounded-md">
                  <Input
                    id="edit-deity-image"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFile(file);
                        // Create URL for preview
                        const imageUrl = URL.createObjectURL(file);
                        setDeityFormData((prev) => ({ ...prev, imagePath: imageUrl }));
                      }
                    }}
                  />
                </div>
                {deityFormData.imagePath && (
                  <div className="mt-2">
                    <p className="text-sm text-muted-foreground mb-1">Current image:</p>
                    <div className="relative h-32 w-full overflow-hidden rounded-md border">
                      <FormattedImage 
                        src={deityFormData.imagePath} 
                        alt="Preview" 
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-deity-description">Description</Label>
                <Textarea
                  id="edit-deity-description"
                  name="description"
                  value={deityFormData.description}
                  onChange={handleDeityInputChange}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-deity-position">Position</Label>
                  <Select value={deityFormData.position} onValueChange={(value) => handleDeitySelectChange("position", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a position" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="left">Left</SelectItem>
                      <SelectItem value="right">Right</SelectItem>
                      <SelectItem value="center">Center</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-deity-order">Order</Label>
                  <Input
                    id="edit-deity-order"
                    name="order"
                    type="number"
                    min="0"
                    value={deityFormData.order}
                    onChange={handleDeityNumberInputChange}
                    required
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="edit-deity-isActive"
                  checked={deityFormData.isActive}
                  onCheckedChange={handleDeityCheckboxChange}
                />
                <Label htmlFor="edit-deity-isActive">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditDeityDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Update</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Deity Dialog */}
      <Dialog open={isDeleteDeityDialogOpen} onOpenChange={setIsDeleteDeityDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Deity</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the deity "{selectedDeity?.name}"?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDeityDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteDeity}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default withAdminAuth(LiveStreamManager);