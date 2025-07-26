import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Scissors, Save, RotateCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { HeroImage } from '@shared/schema';

interface SimpleCropEditorProps {
  heroImage: HeroImage;
  onImageUpdated?: (updatedImage: HeroImage) => void;
  onCancel?: () => void;
}

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function SimpleCropEditor({ heroImage, onImageUpdated, onCancel }: SimpleCropEditorProps) {
  const [cropArea, setCropArea] = useState<CropArea>({ x: 10, y: 10, width: 80, height: 60 });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Apply manual crop mutation
  const applyManualCropMutation = useMutation({
    mutationFn: async (cropData: CropArea) => {
      const response = await fetch(`/api/hero-images/${heroImage.id}/manual-crop`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          cropArea: {
            x: cropData.x / 100,
            y: cropData.y / 100,
            width: cropData.width / 100,
            height: cropData.height / 100
          }
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Network error' }));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "✅ Success!",
        description: "Image cropped successfully",
      });

      queryClient.invalidateQueries({
        queryKey: ['/api/hero-images']
      });

      if (onImageUpdated) {
        onImageUpdated(data.heroImage);
      }
    },
    onError: (error: any) => {
      toast({
        title: "❌ Failed",
        description: error.message || "Could not crop the image",
        variant: "destructive",
      });
    },
  });

  const applyCrop = () => {
    if (cropArea.width < 10 || cropArea.height < 10) {
      toast({
        title: "❌ Crop too small",
        description: "Please make the crop area bigger",
        variant: "destructive",
      });
      return;
    }

    applyManualCropMutation.mutate(cropArea);
  };

  // Simple preset options
  const quickCrops = [
    { name: "Center", x: 15, y: 20, width: 70, height: 60 },
    { name: "Top Half", x: 10, y: 5, width: 80, height: 45 },
    { name: "Bottom Half", x: 10, y: 50, width: 80, height: 45 },
    { name: "Left Side", x: 5, y: 15, width: 45, height: 70 },
    { name: "Right Side", x: 50, y: 15, width: 45, height: 70 },
  ];

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-xl">
          <Scissors className="h-6 w-6 text-blue-600" />
          Simple Image Crop
        </CardTitle>
        <CardDescription className="text-base">
          Choose a quick crop option or adjust manually
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Quick Crop Buttons */}
        <div className="text-center space-y-3">
          <h3 className="font-medium text-lg">Quick Crop Options</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {quickCrops.map((crop) => (
              <Button
                key={crop.name}
                variant="outline"
                onClick={() => setCropArea(crop)}
                className="h-16 text-sm font-medium"
              >
                {crop.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Image Preview */}
        <div className="space-y-4">
          <h3 className="font-medium text-center">Preview</h3>
          <div className="relative mx-auto bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200" style={{ maxWidth: '500px', aspectRatio: '16/10' }}>
            <img
              src={heroImage.imageUrl}
              alt={heroImage.title}
              className="w-full h-full object-cover"
            />

            {/* Crop overlay */}
            <div className="absolute inset-0">
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>

              {/* Crop selection */}
              <div
                className="absolute border-4 border-white bg-transparent"
                style={{
                  left: `${cropArea.x}%`,
                  top: `${cropArea.y}%`,
                  width: `${cropArea.width}%`,
                  height: `${cropArea.height}%`,
                  boxShadow: 'inset 0 0 0 9999px rgba(0, 0, 0, 0.5)',
                }}
              >
                {/* Size indicator */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded text-sm font-bold">
                  {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Simple Adjustments */}
        <div className="bg-gray-50 p-4 rounded-lg space-y-4">
          <h3 className="font-medium text-center">Fine Tune (Optional)</h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Move Left/Right</label>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setCropArea(prev => ({ ...prev, x: Math.max(0, prev.x - 5) }))}
                >
                  ← Left
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setCropArea(prev => ({ ...prev, x: Math.min(100 - prev.width, prev.x + 5) }))}
                >
                  Right →
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Move Up/Down</label>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setCropArea(prev => ({ ...prev, y: Math.max(0, prev.y - 5) }))}
                >
                  ↑ Up
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setCropArea(prev => ({ ...prev, y: Math.min(100 - prev.height, prev.y + 5) }))}
                >
                  Down ↓
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Make Bigger/Smaller</label>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setCropArea(prev => ({ 
                    ...prev, 
                    width: Math.max(10, prev.width - 10),
                    height: Math.max(10, prev.height - 10)
                  }))}
                >
                  − Smaller
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setCropArea(prev => ({ 
                    ...prev, 
                    width: Math.min(100 - prev.x, prev.width + 10),
                    height: Math.min(100 - prev.y, prev.height + 10)
                  }))}
                >
                  + Bigger
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Reset</label>
              <Button 
                variant="outline" 
                onClick={() => setCropArea({ x: 15, y: 20, width: 70, height: 60 })}
                className="w-full"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm text-green-800 font-medium">
            Selected: {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}% 
            at ({Math.round(cropArea.x)}%, {Math.round(cropArea.y)}%)
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
          {onCancel && (
            <Button
              variant="outline"
              onClick={onCancel}
              className="flex-1"
            >
              Cancel
            </Button>
          )}

          <Button
            onClick={applyCrop}
            disabled={applyManualCropMutation.isPending || cropArea.width < 10 || cropArea.height < 10}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
            size="lg"
          >
            {applyManualCropMutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {applyManualCropMutation.isPending ? 'Cropping...' : 'Save Cropped Image'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}