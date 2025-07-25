import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Sparkles, Scissors, Eye, Download, RotateCcw, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import type { HeroImage, CropSuggestion } from '@shared/schema';

interface IntelligentCropManagerProps {
  heroImage: HeroImage;
  onImageUpdated?: (updatedImage: HeroImage) => void;
}

interface AnalysisResponse {
  success: boolean;
  message: string;
  heroImage: HeroImage;
}

interface CropSuggestionsResponse {
  success: boolean;
  cropSuggestions: CropSuggestion[];
}

interface ApplyCropResponse {
  success: boolean;
  message: string;
  heroImage: HeroImage;
}

export function IntelligentCropManager({ heroImage, onImageUpdated }: IntelligentCropManagerProps) {
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch crop suggestions
  const { data: cropSuggestionsData, isLoading: loadingSuggestions } = useQuery({
    queryKey: ['/api/hero-images', heroImage.id, 'crop-suggestions'],
    enabled: !!heroImage.id,
  });

  // Analyze image mutation
  const analyzeImageMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', `/api/hero-images/${heroImage.id}/analyze`, {});
      return await response.json() as AnalysisResponse;
    },
    onSuccess: (data) => {
      toast({
        title: "Image analyzed successfully",
        description: `Generated ${data.heroImage.cropSuggestions?.length || 0} intelligent crop suggestions`,
      });
      
      // Refresh crop suggestions
      queryClient.invalidateQueries({
        queryKey: ['/api/hero-images', heroImage.id, 'crop-suggestions']
      });
      
      if (onImageUpdated) {
        onImageUpdated(data.heroImage);
      }
    },
    onError: (error: any) => {
      toast({
        title: "Analysis failed",
        description: error.message || "Failed to analyze image for cropping suggestions",
        variant: "destructive",
      });
    },
  });

  // Apply crop mutation
  const applyCropMutation = useMutation({
    mutationFn: async (cropId: string) => {
      const response = await apiRequest('POST', `/api/hero-images/${heroImage.id}/apply-crop`, { cropId });
      return await response.json() as ApplyCropResponse;
    },
    onSuccess: (data) => {
      toast({
        title: "Crop applied successfully",
        description: "The hero image has been updated with the selected crop",
      });
      
      // Refresh the hero images list
      queryClient.invalidateQueries({
        queryKey: ['/api/hero-images']
      });
      
      if (onImageUpdated) {
        onImageUpdated(data.heroImage);
      }
    },
    onError: (error: any) => {
      toast({
        title: "Failed to apply crop",
        description: error.message || "Failed to apply the selected crop to the image",
        variant: "destructive",
      });
    },
  });

  const cropSuggestions: CropSuggestion[] = [];
  const hasAnalysis = heroImage.imageAnalysis && cropSuggestions.length > 0;

  const getCropTypeIcon = (type: string) => {
    switch (type) {
      case 'face-centered': return <Eye className="h-4 w-4" />;
      case 'rule-of-thirds': return <Sparkles className="h-4 w-4" />;
      case 'center-crop': return <Scissors className="h-4 w-4" />;
      case 'smart-crop': return <Zap className="h-4 w-4" />;
      default: return <Scissors className="h-4 w-4" />;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'bg-green-100 text-green-800';
    if (confidence >= 0.6) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-600" />
          Intelligent Cropping
        </CardTitle>
        <CardDescription>
          AI-powered image analysis for optimal cropping suggestions with face detection and composition analysis
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Current Image Preview */}
        <div className="space-y-2">
          <h4 className="font-medium">Current Image</h4>
          <div className="relative aspect-video w-full max-w-md bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={heroImage.imageUrl}
              alt={heroImage.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Analysis Button */}
        {!hasAnalysis && (
          <div className="flex flex-col gap-2">
            <Button
              onClick={() => analyzeImageMutation.mutate()}
              disabled={analyzeImageMutation.isPending}
              className="w-full sm:w-auto"
            >
              {analyzeImageMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {analyzeImageMutation.isPending ? 'Analyzing Image...' : 'Analyze for Smart Crops'}
            </Button>
            <p className="text-sm text-muted-foreground">
              This will analyze the image using AI to detect faces, objects, and composition for optimal cropping suggestions.
            </p>
          </div>
        )}

        {/* Analysis Results */}
        {hasAnalysis && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Analysis Results</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => analyzeImageMutation.mutate()}
                disabled={analyzeImageMutation.isPending}
              >
                {analyzeImageMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <RotateCcw className="mr-2 h-4 w-4" />
                )}
                Re-analyze
              </Button>
            </div>

            {/* Image Analysis Summary */}
            {heroImage.imageAnalysis && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="font-semibold text-lg">
                    {(heroImage.imageAnalysis as any)?.faces?.length || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Faces Detected</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg">
                    {(heroImage.imageAnalysis as any)?.objects?.length || 0}
                  </div>
                  <div className="text-sm text-muted-foreground">Objects Found</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg">
                    {cropSuggestions.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Crop Options</div>
                </div>
              </div>
            )}

            {/* Crop Suggestions */}
            <div className="space-y-3">
              <h5 className="font-medium">Crop Suggestions</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cropSuggestions.map((crop) => (
                  <Card
                    key={crop.id}
                    className={`cursor-pointer transition-all ${
                      selectedCrop === crop.id 
                        ? 'ring-2 ring-purple-500 bg-purple-50' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedCrop(crop.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {getCropTypeIcon(crop.type)}
                          <span className="font-medium capitalize">
                            {crop.type.replace('-', ' ')}
                          </span>
                        </div>
                        <Badge 
                          variant="secondary" 
                          className={getConfidenceColor(crop.confidence)}
                        >
                          {Math.round(crop.confidence * 100)}%
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">
                        AI-generated crop suggestion for optimal visual composition
                      </p>
                      
                      <div className="text-xs text-muted-foreground">
                        Optimized crop area for {crop.type} composition
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Apply Selected Crop */}
              {selectedCrop && (
                <div className="pt-4 border-t">
                  <Button
                    onClick={() => applyCropMutation.mutate(selectedCrop)}
                    disabled={applyCropMutation.isPending}
                    className="w-full sm:w-auto"
                  >
                    {applyCropMutation.isPending ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Scissors className="mr-2 h-4 w-4" />
                    )}
                    {applyCropMutation.isPending ? 'Applying Crop...' : 'Apply Selected Crop'}
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    This will create a new cropped version of the image and update the hero image.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loadingSuggestions && !hasAnalysis && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            <span className="ml-2 text-muted-foreground">Loading crop suggestions...</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}