
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Scissors, RotateCcw, Save, Square, Maximize2 } from 'lucide-react';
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
  const [cropArea, setCropArea] = useState<CropArea>({ x: 10, y: 10, width: 80, height: 80 });
  const [imageLoaded, setImageLoaded] = useState(false);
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
        description: "Image cropped and saved successfully",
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

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  // Simple preset crops with better sizes
  const applyQuickCrop = (preset: string) => {
    switch (preset) {
      case 'square':
        setCropArea({ x: 20, y: 20, width: 60, height: 60 });
        break;
      case 'wide':
        setCropArea({ x: 10, y: 30, width: 80, height: 40 });
        break;
      case 'tall':
        setCropArea({ x: 30, y: 10, width: 40, height: 80 });
        break;
      case 'center':
        setCropArea({ x: 15, y: 15, width: 70, height: 70 });
        break;
      default:
        setCropArea({ x: 10, y: 10, width: 80, height: 80 });
    }
  };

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

  // Adjust crop with input controls
  const adjustCrop = (property: keyof CropArea, value: number) => {
    setCropArea(prev => {
      const newCrop = { ...prev, [property]: Math.max(0, Math.min(100, value)) };
      
      // Ensure crop doesn't go outside bounds
      if (newCrop.x + newCrop.width > 100) {
        newCrop.width = 100 - newCrop.x;
      }
      if (newCrop.y + newCrop.height > 100) {
        newCrop.height = 100 - newCrop.y;
      }
      
      return newCrop;
    });
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Scissors className="h-6 w-6 text-blue-600" />
          Easy Photo Crop Tool
        </CardTitle>
        <CardDescription className="text-base">
          Use the buttons below or adjust the numbers to crop your image
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Quick Crop Buttons */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium mb-3">Quick Crop Options:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button
              variant="outline"
              onClick={() => applyQuickCrop('center')}
              className="h-12"
            >
              <Maximize2 className="h-4 w-4 mr-2" />
              Center
            </Button>
            <Button
              variant="outline"
              onClick={() => applyQuickCrop('square')}
              className="h-12"
            >
              <Square className="h-4 w-4 mr-2" />
              Square
            </Button>
            <Button
              variant="outline"
              onClick={() => applyQuickCrop('wide')}
              className="h-12"
            >
              <Maximize2 className="h-4 w-4 mr-2" />
              Wide
            </Button>
            <Button
              variant="outline"
              onClick={() => applyQuickCrop('tall')}
              className="h-12"
            >
              <Maximize2 className="h-4 w-4 mr-2 rotate-90" />
              Tall
            </Button>
          </div>
        </div>

        {/* Manual Controls */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium mb-3">Manual Adjustments:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-600">Left Position</label>
              <input
                type="range"
                min="0"
                max="90"
                value={cropArea.x}
                onChange={(e) => adjustCrop('x', parseInt(e.target.value))}
                className="w-full mt-1"
              />
              <div className="text-xs text-center mt-1">{Math.round(cropArea.x)}%</div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Top Position</label>
              <input
                type="range"
                min="0"
                max="90"
                value={cropArea.y}
                onChange={(e) => adjustCrop('y', parseInt(e.target.value))}
                className="w-full mt-1"
              />
              <div className="text-xs text-center mt-1">{Math.round(cropArea.y)}%</div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Width</label>
              <input
                type="range"
                min="10"
                max="100"
                value={cropArea.width}
                onChange={(e) => adjustCrop('width', parseInt(e.target.value))}
                className="w-full mt-1"
              />
              <div className="text-xs text-center mt-1">{Math.round(cropArea.width)}%</div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Height</label>
              <input
                type="range"
                min="10"
                max="100"
                value={cropArea.height}
                onChange={(e) => adjustCrop('height', parseInt(e.target.value))}
                className="w-full mt-1"
              />
              <div className="text-xs text-center mt-1">{Math.round(cropArea.height)}%</div>
            </div>
          </div>
        </div>

        {/* Image Preview */}
        <div className="relative bg-gray-100 rounded-lg overflow-hidden mx-auto border-2 border-gray-200" style={{ maxWidth: '600px', aspectRatio: '16/10' }}>
          <img
            src={heroImage.imageUrl}
            alt={heroImage.title}
            className="w-full h-full object-cover"
            onLoad={handleImageLoad}
          />
          
          {imageLoaded && (
            <div className="absolute inset-0">
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>
              
              {/* Crop selection box */}
              <div
                className="absolute border-4 border-white bg-transparent shadow-lg"
                style={{
                  left: `${cropArea.x}%`,
                  top: `${cropArea.y}%`,
                  width: `${cropArea.width}%`,
                  height: `${cropArea.height}%`,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  boxShadow: 'inset 0 0 0 9999px rgba(0, 0, 0, 0.5)',
                }}
              >
                {/* Corner indicators */}
                <div className="absolute -top-2 -left-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full"></div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full"></div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-blue-500 border-2 border-white rounded-full"></div>
                
                {/* Size indicator */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  {Math.round(cropArea.width)} × {Math.round(cropArea.height)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Info Panel */}
        <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm text-green-800 font-medium">
            Selected area: {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}% 
            at position ({Math.round(cropArea.x)}%, {Math.round(cropArea.y)}%)
          </p>
          <p className="text-xs text-green-600 mt-1">
            This area will be kept in the final image
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => setCropArea({ x: 10, y: 10, width: 80, height: 80 })}
            className="flex-1"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset to Default
          </Button>
          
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
