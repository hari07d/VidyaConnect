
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
  const [cropArea, setCropArea] = useState<CropArea>({ x: 10, y: 15, width: 80, height: 70 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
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
        title: "Image cropped successfully!",
        description: "Your hero image has been updated",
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
        title: "Crop failed",
        description: error.message || "Failed to crop the image",
        variant: "destructive",
      });
    },
  });

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setIsDragging(true);
    setDragStart({ x, y });
    setCropArea({ x, y, width: 0, height: 0 });
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const currentX = ((e.clientX - rect.left) / rect.width) * 100;
    const currentY = ((e.clientY - rect.top) / rect.height) * 100;
    
    const width = Math.abs(currentX - dragStart.x);
    const height = Math.abs(currentY - dragStart.y);
    const x = Math.min(dragStart.x, currentX);
    const y = Math.min(dragStart.y, currentY);
    
    setCropArea({
      x: Math.max(0, Math.min(x, 100 - width)),
      y: Math.max(0, Math.min(y, 100 - height)),
      width: Math.min(width, 100 - x),
      height: Math.min(height, 100 - y)
    });
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Quick preset crops
  const applyQuickCrop = (preset: string) => {
    switch (preset) {
      case 'square':
        setCropArea({ x: 15, y: 15, width: 70, height: 70 });
        break;
      case 'wide':
        setCropArea({ x: 5, y: 25, width: 90, height: 50 });
        break;
      case 'center':
        setCropArea({ x: 10, y: 15, width: 80, height: 70 });
        break;
      default:
        setCropArea({ x: 10, y: 15, width: 80, height: 70 });
    }
  };

  const applyCrop = () => {
    if (cropArea.width < 20 || cropArea.height < 20) {
      toast({
        title: "Crop area too small",
        description: "Please select a larger area to crop",
        variant: "destructive",
      });
      return;
    }
    
    applyManualCropMutation.mutate(cropArea);
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scissors className="h-5 w-5 text-blue-600" />
          Simple Photo Crop
        </CardTitle>
        <CardDescription>
          Click and drag on the image to select the area you want to keep
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Quick Crop Buttons */}
        <div className="flex gap-2 flex-wrap items-center justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => applyQuickCrop('center')}
            className="flex items-center gap-1"
          >
            <Maximize2 className="h-3 w-3" />
            Center Crop
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => applyQuickCrop('square')}
            className="flex items-center gap-1"
          >
            <Square className="h-3 w-3" />
            Square
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => applyQuickCrop('wide')}
            className="flex items-center gap-1"
          >
            <Maximize2 className="h-3 w-3" />
            Wide
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCropArea({ x: 10, y: 15, width: 80, height: 70 })}
          >
            <RotateCcw className="mr-1 h-3 w-3" />
            Reset
          </Button>
        </div>

        {/* Image with Crop Overlay */}
        <div className="relative bg-gray-100 rounded-lg overflow-hidden mx-auto" style={{ maxWidth: '600px', aspectRatio: '16/10' }}>
          <img
            ref={imageRef}
            src={heroImage.imageUrl}
            alt={heroImage.title}
            className="w-full h-full object-cover"
            onLoad={handleImageLoad}
            style={{ filter: 'brightness(0.8)' }}
          />
          
          {imageLoaded && (
            <div
              className="absolute inset-0 cursor-crosshair"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {/* Crop selection box */}
              <div
                className="absolute border-4 border-white bg-transparent shadow-2xl"
                style={{
                  left: `${cropArea.x}%`,
                  top: `${cropArea.y}%`,
                  width: `${cropArea.width}%`,
                  height: `${cropArea.height}%`,
                  boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.6)',
                }}
              >
                {/* Corner indicators */}
                <div className="absolute -top-2 -left-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full"></div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full"></div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full"></div>
                
                {/* Size indicator */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}%
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Simple Info */}
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            Selected area: {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}%
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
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
            disabled={applyManualCropMutation.isPending || cropArea.width < 20 || cropArea.height < 20}
            className="flex-1"
            size="lg"
          >
            {applyManualCropMutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {applyManualCropMutation.isPending ? 'Cropping...' : 'Apply Crop'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
