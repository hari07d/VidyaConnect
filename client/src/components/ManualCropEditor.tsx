
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Loader2, Scissors, RotateCcw, Download, Square, Circle, Eye, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import type { HeroImage } from '@shared/schema';

interface ManualCropEditorProps {
  heroImage: HeroImage;
  onImageUpdated?: (updatedImage: HeroImage) => void;
}

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ApplyCropResponse {
  success: boolean;
  message: string;
  heroImage: HeroImage;
}

export function ManualCropEditor({ heroImage, onImageUpdated }: ManualCropEditorProps) {
  const [cropArea, setCropArea] = useState<CropArea>({ x: 10, y: 10, width: 80, height: 60 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [previewMode, setPreviewMode] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

      return await response.json() as ApplyCropResponse;
    },
    onSuccess: (data) => {
      toast({
        title: "Manual crop applied successfully",
        description: "The hero image has been updated with your custom crop",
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
        title: "Failed to apply crop",
        description: error.message || "Failed to apply the manual crop to the image",
        variant: "destructive",
      });
    },
  });

  const handleImageLoad = useCallback(() => {
    if (imageRef.current) {
      setImageDimensions({
        width: imageRef.current.naturalWidth,
        height: imageRef.current.naturalHeight
      });
      setImageLoaded(true);
    }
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

  const resetCrop = () => {
    setCropArea({ x: 10, y: 10, width: 80, height: 60 });
    setPreviewMode(false);
  };

  const applyCrop = () => {
    if (cropArea.width < 10 || cropArea.height < 10) {
      toast({
        title: "Invalid crop area",
        description: "Please select a larger crop area (minimum 10% width and height)",
        variant: "destructive",
      });
      return;
    }
    
    applyManualCropMutation.mutate(cropArea);
  };

  const presetCrops = [
    { name: "Square", ratio: 1, icon: Square },
    { name: "16:9", ratio: 16/9, icon: Circle },
    { name: "4:3", ratio: 4/3, icon: Eye },
  ];

  const applyCropPreset = (ratio: number) => {
    const containerWidth = 80;
    const containerHeight = containerWidth / ratio;
    
    setCropArea({
      x: 10,
      y: Math.max(10, 50 - containerHeight / 2),
      width: containerWidth,
      height: Math.min(containerHeight, 80)
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scissors className="h-5 w-5 text-blue-600" />
          Manual Photo Cropping
        </CardTitle>
        <CardDescription>
          Manually select and crop your hero images with precise control over the crop area
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Image Editor */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Crop Editor</h4>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPreviewMode(!previewMode)}
              >
                <Eye className="mr-2 h-4 w-4" />
                {previewMode ? 'Edit' : 'Preview'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={resetCrop}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>

          {/* Crop Presets */}
          <div className="flex gap-2 flex-wrap">
            <span className="text-sm text-muted-foreground">Quick ratios:</span>
            {presetCrops.map((preset) => (
              <Button
                key={preset.name}
                variant="outline"
                size="sm"
                onClick={() => applyCropPreset(preset.ratio)}
                className="flex items-center gap-1"
              >
                <preset.icon className="h-3 w-3" />
                {preset.name}
              </Button>
            ))}
          </div>

          {/* Main Crop Interface */}
          <div className="relative bg-gray-100 rounded-lg overflow-hidden" style={{ aspectRatio: '16/9' }}>
            <img
              ref={imageRef}
              src={heroImage.imageUrl}
              alt={heroImage.title}
              className="w-full h-full object-cover"
              onLoad={handleImageLoad}
              style={{
                filter: previewMode ? 'none' : 'brightness(0.7)',
              }}
            />
            
            {imageLoaded && !previewMode && (
              <>
                {/* Crop overlay */}
                <div
                  className="absolute inset-0 cursor-crosshair"
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                >
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/50"></div>
                  
                  {/* Crop selection */}
                  <div
                    className="absolute border-2 border-white bg-transparent shadow-lg"
                    style={{
                      left: `${cropArea.x}%`,
                      top: `${cropArea.y}%`,
                      width: `${cropArea.width}%`,
                      height: `${cropArea.height}%`,
                      boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {/* Corner handles */}
                    <div className="absolute -top-1 -left-1 w-3 h-3 bg-white border border-gray-400 rounded-sm"></div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-white border border-gray-400 rounded-sm"></div>
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-white border border-gray-400 rounded-sm"></div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-white border border-gray-400 rounded-sm"></div>
                    
                    {/* Crop info */}
                    <div className="absolute -top-8 left-0 bg-white px-2 py-1 rounded text-xs font-medium shadow-md">
                      {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}%
                    </div>
                  </div>
                </div>
              </>
            )}

            {previewMode && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="bg-white p-2 rounded shadow-lg">
                  <div className="text-xs text-muted-foreground mb-1">Crop Preview</div>
                  <div
                    className="border rounded overflow-hidden"
                    style={{
                      width: '200px',
                      height: `${200 * (cropArea.height / cropArea.width)}px`,
                      maxHeight: '150px'
                    }}
                  >
                    <img
                      src={heroImage.imageUrl}
                      alt="Crop preview"
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition: `${cropArea.x + cropArea.width/2}% ${cropArea.y + cropArea.height/2}%`,
                        transform: `scale(${100/cropArea.width})`,
                        transformOrigin: `${cropArea.x + cropArea.width/2}% ${cropArea.y + cropArea.height/2}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Simplified Controls */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="space-y-2">
              <label className="text-sm font-medium">X: {Math.round(cropArea.x)}%</label>
              <Slider
                value={[cropArea.x]}
                onValueChange={([value]) => setCropArea(prev => ({ 
                  ...prev, 
                  x: Math.min(value, 100 - prev.width) 
                }))}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Y: {Math.round(cropArea.y)}%</label>
              <Slider
                value={[cropArea.y]}
                onValueChange={([value]) => setCropArea(prev => ({ 
                  ...prev, 
                  y: Math.min(value, 100 - prev.height) 
                }))}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Width: {Math.round(cropArea.width)}%</label>
              <Slider
                value={[cropArea.width]}
                onValueChange={([value]) => setCropArea(prev => ({ 
                  ...prev, 
                  width: Math.min(value, 100 - prev.x) 
                }))}
                min={10}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Height: {Math.round(cropArea.height)}%</label>
              <Slider
                value={[cropArea.height]}
                onValueChange={([value]) => setCropArea(prev => ({ 
                  ...prev, 
                  height: Math.min(value, 100 - prev.y) 
                }))}
                min={10}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
          </div>

          {/* Crop Info */}
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div className="flex gap-4 text-sm">
              <span>Position: {Math.round(cropArea.x)}%, {Math.round(cropArea.y)}%</span>
              <span>Size: {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}%</span>
              <Badge variant="secondary">
                Ratio: {(cropArea.width / cropArea.height).toFixed(2)}:1
              </Badge>
            </div>
          </div>

          {/* Apply Button */}
          <div className="pt-4 border-t">
            <Button
              onClick={applyCrop}
              disabled={applyManualCropMutation.isPending || cropArea.width < 10 || cropArea.height < 10}
              className="w-full sm:w-auto"
              size="lg"
            >
              {applyManualCropMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              {applyManualCropMutation.isPending ? 'Applying Crop...' : 'Apply Manual Crop'}
            </Button>
            <p className="text-sm text-muted-foreground mt-2">
              This will create a cropped version of the image based on your selection.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
