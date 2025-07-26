import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Crop, Square } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { HeroImage } from '@shared/schema';

interface SimpleCropEditorProps {
  heroImage: HeroImage;
  onImageUpdated?: (updatedImage: HeroImage) => void;
  onCancel?: () => void;
}

interface CropPreset {
  name: string;
  description: string;
  cropArea: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

const cropPresets: CropPreset[] = [
  {
    name: "Center",
    description: "Focus on the center of the image",
    cropArea: { x: 0.125, y: 0.125, width: 0.75, height: 0.75 }
  },
  {
    name: "Top Half",
    description: "Show the top portion of the image",
    cropArea: { x: 0, y: 0, width: 1, height: 0.6 }
  },
  {
    name: "Bottom Half",
    description: "Show the bottom portion of the image",
    cropArea: { x: 0, y: 0.4, width: 1, height: 0.6 }
  },
  {
    name: "Left Side",
    description: "Focus on the left side",
    cropArea: { x: 0, y: 0, width: 0.6, height: 1 }
  },
  {
    name: "Right Side", 
    description: "Focus on the right side",
    cropArea: { x: 0.4, y: 0, width: 0.6, height: 1 }
  },
  {
    name: "Square Center",
    description: "Square crop from center",
    cropArea: { x: 0.2, y: 0.2, width: 0.6, height: 0.6 }
  }
];

export function SimpleCropEditor({ heroImage, onImageUpdated, onCancel }: SimpleCropEditorProps) {
  const [selectedPreset, setSelectedPreset] = useState<CropPreset | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Apply crop mutation
  const applyCropMutation = useMutation({
    mutationFn: async (cropData: CropPreset) => {
      const response = await fetch(`/api/hero-images/${heroImage.id}/manual-crop`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          cropArea: cropData.cropArea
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
        title: "Image cropped successfully",
        description: "The hero image has been updated with the new crop",
      });
      
      queryClient.invalidateQueries({
        queryKey: ['/api/hero-images']
      });
      
      if (onImageUpdated) {
        onImageUpdated(data.heroImage);
      }
      
      setSelectedPreset(null);
    },
    onError: (error: any) => {
      toast({
        title: "Failed to crop image",
        description: error.message || "Failed to apply the crop to the image",
        variant: "destructive",
      });
    },
  });

  const handleApplyCrop = () => {
    if (!selectedPreset) return;
    applyCropMutation.mutate(selectedPreset);
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Crop className="h-5 w-5" />
          Simple Crop Options
        </CardTitle>
        <CardDescription>
          Choose a preset crop style for "{heroImage.title}"
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Image Preview */}
        <div className="relative">
          <img
            src={heroImage.imageUrl}
            alt={heroImage.title}
            className="w-full h-48 object-cover rounded-lg border"
          />
        </div>

        {/* Crop Presets */}
        <div className="grid grid-cols-2 gap-3">
          {cropPresets.map((preset, index) => (
            <button
              key={index}
              onClick={() => setSelectedPreset(preset)}
              className={`p-3 text-left border rounded-lg transition-all hover:shadow-md ${
                selectedPreset?.name === preset.name
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-sm">{preset.name}</div>
              <div className="text-xs text-gray-600 mt-1">{preset.description}</div>
            </button>
          ))}
        </div>

        {/* Apply Button */}
        <div className="flex gap-2">
          <Button
            onClick={handleApplyCrop}
            disabled={!selectedPreset || applyCropMutation.isPending}
            className="flex-1"
          >
            {applyCropMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Applying Crop...
              </>
            ) : (
              <>
                <Square className="mr-2 h-4 w-4" />
                Apply {selectedPreset?.name} Crop
              </>
            )}
          </Button>
          
          <Button
            variant="outline"
            onClick={() => {
              setSelectedPreset(null);
              onCancel?.();
            }}
            disabled={applyCropMutation.isPending}
          >
            Cancel
          </Button>
        </div>

        {selectedPreset && (
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              <strong>Selected:</strong> {selectedPreset.name} - {selectedPreset.description}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}