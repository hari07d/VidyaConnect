import React, { useState, useRef, useCallback, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  FileVideo, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Check, 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Eye, 
  Clock, 
  HardDrive, 
  Film, 
  Tag,
  AlertTriangle,
  CheckCircle,
  Info,
  Link as LinkIcon,
  ExternalLink
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { LotusSpinner } from "@/components/ui/spiritual-spinner";

interface VideoUploadWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (videoData: any) => void;
  isSubmitting?: boolean;
  categories: Array<{ value: string; label: string; color: string }>;
  uploadMutation: any;
}

interface VideoInfo {
  duration: number;
  size: number;
  width: number;
  height: number;
  format: string;
  bitrate?: number;
}

interface WizardStep {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  isComplete: boolean;
  isActive: boolean;
}

const VideoUploadWizard: React.FC<VideoUploadWizardProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  categories,
  uploadMutation
}) => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Wizard state
  const [currentStep, setCurrentStep] = useState(0);
  const [uploadMode, setUploadMode] = useState<'file' | 'url'>('file');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Form data
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    videoUrl: "",
    category: "",
    thumbnailUrl: "",
    duration: ""
  });

  // Wizard steps configuration
  const steps: WizardStep[] = [
    {
      id: 'source',
      title: 'Choose Source',
      description: 'Select video source type',
      icon: Upload,
      isComplete: uploadMode === 'file' ? !!videoFile : !!formData.videoUrl,
      isActive: currentStep === 0
    },
    {
      id: 'preview',
      title: 'Preview & Validate',
      description: 'Review video details',
      icon: Eye,
      isComplete: validationErrors.length === 0 && (videoInfo !== null || formData.videoUrl !== ''),
      isActive: currentStep === 1
    },
    {
      id: 'details',
      title: 'Video Details',
      description: 'Add title and description',
      icon: Tag,
      isComplete: !!formData.title && !!formData.category,
      isActive: currentStep === 2
    },
    {
      id: 'confirm',
      title: 'Confirm & Upload',
      description: 'Review and submit',
      icon: CheckCircle,
      isComplete: false,
      isActive: currentStep === 3
    }
  ];

  // Reset wizard state
  const resetWizard = useCallback(() => {
    setCurrentStep(0);
    setUploadMode('file');
    setVideoFile(null);
    setVideoInfo(null);
    setIsProcessing(false);
    setPreviewUrl("");
    setIsPlaying(false);
    setIsMuted(true);
    setValidationErrors([]);
    setUploadProgress(0);
    setFormData({
      title: "",
      description: "",
      videoUrl: "",
      category: "",
      thumbnailUrl: "",
      duration: ""
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  // Handle video file selection
  const handleVideoFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setValidationErrors([]);

    try {
      // Validate file type
      const validTypes = ['video/mp4', 'video/webm', 'video/mov', 'video/avi', 'video/quicktime'];
      if (!validTypes.includes(file.type)) {
        throw new Error('Invalid file type. Please select MP4, WebM, MOV, or AVI files.');
      }

      // Validate file size (100MB limit)
      const maxSize = 100 * 1024 * 1024;
      if (file.size > maxSize) {
        throw new Error('File size too large. Please select a video smaller than 100MB.');
      }

      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      // Extract video metadata
      const video = document.createElement('video');
      video.preload = 'metadata';
      
      video.onloadedmetadata = () => {
        const info: VideoInfo = {
          duration: video.duration,
          size: file.size,
          width: video.videoWidth,
          height: video.videoHeight,
          format: file.type
        };

        setVideoInfo(info);
        setFormData(prev => ({
          ...prev,
          duration: formatDuration(video.duration),
          videoUrl: url
        }));

        // Auto-generate title from filename
        const fileName = file.name.replace(/\.[^/.]+$/, "");
        setFormData(prev => ({
          ...prev,
          title: prev.title || fileName
        }));

        setIsProcessing(false);
      };

      video.onerror = () => {
        throw new Error('Unable to process video file. Please ensure it\'s a valid video.');
      };

      video.src = url;
    } catch (error) {
      setValidationErrors([error instanceof Error ? error.message : 'Unknown error occurred']);
      setIsProcessing(false);
    }
  }, []);

  // Handle URL video
  const handleUrlChange = useCallback((url: string) => {
    setFormData(prev => ({ ...prev, videoUrl: url }));
    setValidationErrors([]);

    if (url) {
      // Basic URL validation
      try {
        new URL(url);
        // Check if it's a known video platform
        const isYouTube = /(?:youtube\.com|youtu\.be)/.test(url);
        const isVimeo = /vimeo\.com/.test(url);
        const isDirect = /\.(mp4|webm|mov|avi)$/i.test(url);

        if (!isYouTube && !isVimeo && !isDirect) {
          setValidationErrors(['Please provide a valid YouTube, Vimeo, or direct video URL']);
        }
      } catch {
        setValidationErrors(['Please provide a valid URL']);
      }
    }
  }, []);

  // Format duration helper
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Format file size helper
  const formatFileSize = (bytes: number): string => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  // Video player controls
  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Navigation functions
  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return uploadMode === 'file' ? !!videoFile && validationErrors.length === 0 : !!formData.videoUrl && validationErrors.length === 0;
      case 1:
        return validationErrors.length === 0;
      case 2:
        return !!formData.title && !!formData.category;
      default:
        return true;
    }
  };

  // Handle final submission
  const handleSubmit = async () => {
    try {
      if (uploadMode === 'file' && videoFile) {
        setUploadProgress(0);
        const uploadResult = await uploadMutation.mutateAsync(videoFile);
        const videoData = {
          ...formData,
          videoUrl: uploadResult.url
        };
        onSubmit(videoData);
      } else {
        onSubmit(formData);
      }
      resetWizard();
      onClose();
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to upload video",
        variant: "destructive",
      });
    }
  };

  // Handle close
  const handleClose = () => {
    resetWizard();
    onClose();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        <Card className="border-0 shadow-2xl">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Film className="h-6 w-6 text-blue-600" />
                  Video Upload Wizard
                </CardTitle>
                <CardDescription>
                  Upload videos with guided assistance and real-time validation
                </CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={handleClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Step Progress */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.id} className="flex items-center">
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                          step.isActive
                            ? 'border-blue-500 bg-blue-50 text-blue-600'
                            : step.isComplete
                            ? 'border-green-500 bg-green-50 text-green-600'
                            : 'border-gray-300 bg-gray-50 text-gray-400'
                        }`}
                      >
                        {step.isComplete ? (
                          <Check className="h-5 w-5" />
                        ) : (
                          <Icon className="h-5 w-5" />
                        )}
                      </div>
                      {index < steps.length - 1 && (
                        <div
                          className={`w-16 h-1 mx-2 transition-all ${
                            step.isComplete ? 'bg-green-500' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-lg">{steps[currentStep].title}</h3>
                <p className="text-gray-600 text-sm">{steps[currentStep].description}</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <AnimatePresence mode="wait">
              {/* Step 0: Choose Source */}
              {currentStep === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="grid gap-4">
                    <Label className="text-base font-semibold">Choose Video Source</Label>
                    <div className="grid md:grid-cols-2 gap-4">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                          uploadMode === 'file'
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                        onClick={() => setUploadMode('file')}
                      >
                        <div className="text-center space-y-3">
                          <FileVideo className="h-12 w-12 mx-auto text-blue-600" />
                          <h3 className="font-semibold">Upload File</h3>
                          <p className="text-sm text-gray-600">
                            Upload video files from your device
                          </p>
                          <Badge variant="secondary">MP4, WebM, MOV, AVI</Badge>
                        </div>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                          uploadMode === 'url'
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                        onClick={() => setUploadMode('url')}
                      >
                        <div className="text-center space-y-3">
                          <LinkIcon className="h-12 w-12 mx-auto text-blue-600" />
                          <h3 className="font-semibold">Video URL</h3>
                          <p className="text-sm text-gray-600">
                            Add videos from YouTube, Vimeo, or direct links
                          </p>
                          <Badge variant="secondary">YouTube, Vimeo, Direct</Badge>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* File Upload Section */}
                  {uploadMode === 'file' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="video/*"
                          onChange={handleVideoFileChange}
                          className="hidden"
                        />
                        
                        {isProcessing ? (
                          <div className="space-y-4">
                            <LotusSpinner size="lg" />
                            <p className="text-sm text-gray-600">Processing video...</p>
                          </div>
                        ) : videoFile ? (
                          <div className="space-y-4">
                            <FileVideo className="h-16 w-16 mx-auto text-green-600" />
                            <div>
                              <p className="font-semibold">{videoFile.name}</p>
                              <p className="text-sm text-gray-600">
                                {formatFileSize(videoFile.size)}
                                {videoInfo && ` • ${formatDuration(videoInfo.duration)}`}
                                {videoInfo && ` • ${videoInfo.width}x${videoInfo.height}`}
                              </p>
                            </div>
                            <Button
                              variant="outline"
                              onClick={() => fileInputRef.current?.click()}
                              className="mt-2"
                            >
                              Change File
                            </Button>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <FileVideo className="h-16 w-16 mx-auto text-gray-400" />
                            <div>
                              <p className="text-lg font-semibold">Drop your video here</p>
                              <p className="text-sm text-gray-600 mb-4">
                                or click to browse files
                              </p>
                              <Button onClick={() => fileInputRef.current?.click()}>
                                <Upload className="h-4 w-4 mr-2" />
                                Choose Video File
                              </Button>
                            </div>
                            <div className="text-xs text-gray-500 space-y-1">
                              <p>Supported formats: MP4, WebM, MOV, AVI</p>
                              <p>Maximum file size: 100MB</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* URL Input Section */}
                  {uploadMode === 'url' && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="videoUrl">Video URL</Label>
                        <Input
                          id="videoUrl"
                          type="url"
                          placeholder="https://www.youtube.com/watch?v=..."
                          value={formData.videoUrl}
                          onChange={(e) => handleUrlChange(e.target.value)}
                        />
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <ExternalLink className="h-3 w-3" />
                            <span>YouTube</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ExternalLink className="h-3 w-3" />
                            <span>Vimeo</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ExternalLink className="h-3 w-3" />
                            <span>Direct Links</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Validation Errors */}
                  {validationErrors.length > 0 && (
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        <ul className="list-disc list-inside space-y-1">
                          {validationErrors.map((error, index) => (
                            <li key={index}>{error}</li>
                          ))}
                        </ul>
                      </AlertDescription>
                    </Alert>
                  )}
                </motion.div>
              )}

              {/* Step 1: Preview & Validate */}
              {currentStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="space-y-6"
                >
                  {uploadMode === 'file' && previewUrl && (
                    <div className="space-y-4">
                      <Label className="text-base font-semibold">Video Preview</Label>
                      <div className="relative bg-black rounded-lg overflow-hidden">
                        <video
                          ref={videoRef}
                          src={previewUrl}
                          className="w-full h-64 object-contain"
                          muted={isMuted}
                          onPlay={() => setIsPlaying(true)}
                          onPause={() => setIsPlaying(false)}
                        />
                        
                        {/* Video Controls */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={togglePlayPause}
                            >
                              {isPlaying ? (
                                <Pause className="h-4 w-4" />
                              ) : (
                                <Play className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={toggleMute}
                            >
                              {isMuted ? (
                                <VolumeX className="h-4 w-4" />
                              ) : (
                                <Volume2 className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Video Information */}
                  {videoInfo && (
                    <div className="grid md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <Info className="h-4 w-4" />
                            Video Information
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Duration:</span>
                            <span className="font-medium">{formatDuration(videoInfo.duration)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Resolution:</span>
                            <span className="font-medium">{videoInfo.width}x{videoInfo.height}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">File Size:</span>
                            <span className="font-medium">{formatFileSize(videoInfo.size)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Format:</span>
                            <span className="font-medium">{videoInfo.format}</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            Validation Status
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-green-600" />
                            <span>Valid video format</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-green-600" />
                            <span>File size within limits</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-green-600" />
                            <span>Video metadata extracted</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-green-600" />
                            <span>Ready for upload</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {uploadMode === 'url' && formData.videoUrl && (
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        Video URL has been validated and is ready for processing.
                      </AlertDescription>
                    </Alert>
                  )}
                </motion.div>
              )}

              {/* Step 2: Video Details */}
              {currentStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Video Title *</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter an engaging title for your video"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Describe your video content..."
                        rows={4}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              <div className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-full ${category.color}`} />
                                {category.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="thumbnailUrl">Thumbnail URL (Optional)</Label>
                        <Input
                          id="thumbnailUrl"
                          type="url"
                          value={formData.thumbnailUrl}
                          onChange={(e) => setFormData(prev => ({ ...prev, thumbnailUrl: e.target.value }))}
                          placeholder="https://example.com/thumbnail.jpg"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="duration">Duration</Label>
                        <Input
                          id="duration"
                          value={formData.duration}
                          onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                          placeholder="e.g., 5:30 or 1h 20m"
                          disabled={videoInfo !== null}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Confirm & Upload */}
              {currentStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <h3 className="text-lg font-semibold mb-2">Ready to Upload</h3>
                    <p className="text-gray-600">
                      Please review your video details before uploading.
                    </p>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Video Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Title:</span>
                          <span className="font-medium">{formData.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Category:</span>
                          <span className="font-medium">
                            {categories.find(cat => cat.value === formData.category)?.label}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Source:</span>
                          <span className="font-medium">
                            {uploadMode === 'file' ? 'File Upload' : 'URL'}
                          </span>
                        </div>
                        {videoInfo && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Duration:</span>
                              <span className="font-medium">{formatDuration(videoInfo.duration)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">File Size:</span>
                              <span className="font-medium">{formatFileSize(videoInfo.size)}</span>
                            </div>
                          </>
                        )}
                        {formData.description && (
                          <div>
                            <span className="text-gray-600">Description:</span>
                            <p className="mt-1 text-sm">{formData.description}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {uploadMode === 'file' && uploadProgress > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Upload Progress</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <Separator />

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={currentStep === 0 ? handleClose : prevStep}
                disabled={isSubmitting}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                {currentStep === 0 ? 'Cancel' : 'Previous'}
              </Button>

              <div className="flex gap-2">
                {currentStep < steps.length - 1 ? (
                  <Button
                    onClick={nextStep}
                    disabled={!canProceed() || isProcessing}
                  >
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!canProceed() || isSubmitting}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {isSubmitting ? (
                      <>
                        <LotusSpinner size="sm" />
                        <span className="ml-2">Uploading...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Video
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default VideoUploadWizard;