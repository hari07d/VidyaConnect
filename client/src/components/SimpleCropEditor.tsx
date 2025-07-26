
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Crop, RotateCcw, Check, X } from 'lucide-react';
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
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [resizeHandle, setResizeHandle] = useState<string>('');
  const containerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Apply crop mutation
  const applyCropMutation = useMutation({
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
        title: "Image cropped successfully",
        description: "The hero image has been updated with the new crop",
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
        title: "Failed to crop image",
        description: error.message || "Failed to apply the crop to the image",
        variant: "destructive",
      });
    },
  });

  const getMousePosition = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    };
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent, handle?: string) => {
    e.preventDefault();
    const pos = getMousePosition(e);
    
    if (handle) {
      setIsResizing(true);
      setResizeHandle(handle);
    } else {
      setIsDragging(true);
    }
    
    setDragStart(pos);
  }, [getMousePosition]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging && !isResizing) return;
    
    const pos = getMousePosition(e);
    const deltaX = pos.x - dragStart.x;
    const deltaY = pos.y - dragStart.y;

    if (isDragging) {
      // Move the entire crop area
      setCropArea(prev => ({
        ...prev,
        x: Math.max(0, Math.min(prev.x + deltaX, 100 - prev.width)),
        y: Math.max(0, Math.min(prev.y + deltaY, 100 - prev.height))
      }));
      setDragStart(pos);
    } else if (isResizing) {
      // Resize based on which handle is being dragged
      setCropArea(prev => {
        let newCrop = { ...prev };
        
        switch (resizeHandle) {
          case 'nw': // top-left
            newCrop.width = Math.max(10, prev.width - deltaX);
            newCrop.height = Math.max(10, prev.height - deltaY);
            newCrop.x = Math.max(0, prev.x + deltaX);
            newCrop.y = Math.max(0, prev.y + deltaY);
            break;
          case 'ne': // top-right
            newCrop.width = Math.max(10, prev.width + deltaX);
            newCrop.height = Math.max(10, prev.height - deltaY);
            newCrop.y = Math.max(0, prev.y + deltaY);
            break;
          case 'sw': // bottom-left
            newCrop.width = Math.max(10, prev.width - deltaX);
            newCrop.height = Math.max(10, prev.height + deltaY);
            newCrop.x = Math.max(0, prev.x + deltaX);
            break;
          case 'se': // bottom-right
            newCrop.width = Math.max(10, prev.width + deltaX);
            newCrop.height = Math.max(10, prev.height + deltaY);
            break;
        }
        
        // Ensure crop doesn't go outside bounds
        newCrop.width = Math.min(newCrop.width, 100 - newCrop.x);
        newCrop.height = Math.min(newCrop.height, 100 - newCrop.y);
        
        return newCrop;
      });
      setDragStart(pos);
    }
  }, [isDragging, isResizing, dragStart, resizeHandle, getMousePosition]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeHandle('');
  }, []);

  const resetCrop = () => {
    setCropArea({ x: 10, y: 10, width: 80, height: 60 });
  };

  const handleApplyCrop = () => {
    if (cropArea.width < 5 || cropArea.height < 5) {
      toast({
        title: "Crop area too small",
        description: "Please select a larger area to crop (minimum 5%)",
        variant: "destructive",
      });
      return;
    }
    
    // Ensure valid crop area
    const validCropArea = {
      x: Math.max(0, Math.min(cropArea.x, 95)),
      y: Math.max(0, Math.min(cropArea.y, 95)),
      width: Math.max(5, Math.min(cropArea.width, 100 - cropArea.x)),
      height: Math.max(5, Math.min(cropArea.height, 100 - cropArea.y))
    };
    
    applyCropMutation.mutate(validCropArea);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Crop className="h-5 w-5" />
          Crop Image
        </CardTitle>
        <CardDescription>
          Drag to move the crop area, use corner handles to resize
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Crop Interface */}
        <div className="space-y-4">
          <div
            ref={containerRef}
            className="relative w-full bg-gray-100 rounded-lg overflow-hidden cursor-crosshair select-none"
            style={{ aspectRatio: '16/9', height: '400px' }}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Main Image */}
            <img
              src={heroImage.imageUrl}
              alt={heroImage.title}
              className="w-full h-full object-cover"
              draggable={false}
            />
            
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 pointer-events-none" />
            
            {/* Crop Selection Area */}
            <div
              className="absolute border-2 border-white bg-transparent cursor-move"
              style={{
                left: `${cropArea.x}%`,
                top: `${cropArea.y}%`,
                width: `${cropArea.width}%`,
                height: `${cropArea.height}%`,
                boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5)',
              }}
              onMouseDown={(e) => handleMouseDown(e)}
            >
              {/* Crop Area Content (shows the actual image) */}
              <div className="w-full h-full overflow-hidden">
                <img
                  src={heroImage.imageUrl}
                  alt="Crop preview"
                  className="object-cover"
                  style={{
                    width: `${100 / (cropArea.width / 100)}%`,
                    height: `${100 / (cropArea.height / 100)}%`,
                    marginLeft: `-${(cropArea.x / cropArea.width) * 100}%`,
                    marginTop: `-${(cropArea.y / cropArea.height) * 100}%`,
                  }}
                  draggable={false}
                />
              </div>
              
              {/* Corner Resize Handles */}
              <div
                className="absolute -top-2 -left-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full cursor-nw-resize"
                onMouseDown={(e) => handleMouseDown(e, 'nw')}
              />
              <div
                className="absolute -top-2 -right-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full cursor-ne-resize"
                onMouseDown={(e) => handleMouseDown(e, 'ne')}
              />
              <div
                className="absolute -bottom-2 -left-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full cursor-sw-resize"
                onMouseDown={(e) => handleMouseDown(e, 'sw')}
              />
              <div
                className="absolute -bottom-2 -right-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full cursor-se-resize"
                onMouseDown={(e) => handleMouseDown(e, 'se')}
              />
              
              {/* Crop Info */}
              <div className="absolute -top-8 left-0 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}%
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={resetCrop}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
            
            <div className="text-sm text-muted-foreground">
              Position: {Math.round(cropArea.x)}%, {Math.round(cropArea.y)}% • 
              Size: {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}%
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onCancel}
              disabled={applyCropMutation.isPending}
              className="flex-1"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
            <Button
              onClick={handleApplyCrop}
              disabled={applyCropMutation.isPending || cropArea.width < 10 || cropArea.height < 10}
              className="flex-1"
            >
              {applyCropMutation.isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Check className="mr-2 h-4 w-4" />
              )}
              {applyCropMutation.isPending ? 'Applying...' : 'Apply Crop'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
