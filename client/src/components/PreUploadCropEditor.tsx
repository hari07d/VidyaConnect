
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Scissors, RotateCcw, Eye, Save, Square, Circle, Maximize } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PreUploadCropEditorProps {
  imageFile: File;
  onCropComplete: (croppedFile: File) => void;
  onCancel: () => void;
}

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function PreUploadCropEditor({ imageFile, onCropComplete, onCancel }: PreUploadCropEditorProps) {
  const [cropArea, setCropArea] = useState<CropArea>({ x: 10, y: 10, width: 80, height: 60 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [previewMode, setPreviewMode] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [imageFile]);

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

  const createCroppedFile = async (): Promise<File> => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        // Calculate actual crop coordinates
        const cropX = (cropArea.x / 100) * img.naturalWidth;
        const cropY = (cropArea.y / 100) * img.naturalHeight;
        const cropWidth = (cropArea.width / 100) * img.naturalWidth;
        const cropHeight = (cropArea.height / 100) * img.naturalHeight;
        
        // Set canvas size to crop dimensions
        canvas.width = cropWidth;
        canvas.height = cropHeight;
        
        if (ctx) {
          // Draw the cropped portion
          ctx.drawImage(
            img,
            cropX, cropY, cropWidth, cropHeight,
            0, 0, cropWidth, cropHeight
          );
          
          // Convert canvas to blob then to file
          canvas.toBlob((blob) => {
            if (blob) {
              const croppedFile = new File([blob], imageFile.name, {
                type: imageFile.type,
                lastModified: Date.now()
              });
              resolve(croppedFile);
            } else {
              reject(new Error('Failed to create cropped image'));
            }
          }, imageFile.type, 0.9);
        } else {
          reject(new Error('Canvas context not available'));
        }
      };
      
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = imageUrl;
    });
  };

  const handleApplyCrop = async () => {
    if (cropArea.width < 5 || cropArea.height < 5) {
      toast({
        title: "Invalid crop area",
        description: "Please select a larger crop area (minimum 5% width and height)",
        variant: "destructive",
      });
      return;
    }

    try {
      const croppedFile = await createCroppedFile();
      onCropComplete(croppedFile);
      toast({
        title: "Image cropped successfully",
        description: "Your image has been cropped and is ready to upload",
      });
    } catch (error) {
      console.error('Error cropping image:', error);
      toast({
        title: "Crop failed",
        description: "Failed to crop the image. Please try again.",
        variant: "destructive",
      });
    }
  };

  const presetCrops = [
    { name: "Square", ratio: 1, icon: Square },
    { name: "16:9", ratio: 16/9, icon: Maximize },
    { name: "4:3", ratio: 4/3, icon: Circle },
  ];

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scissors className="h-5 w-5 text-blue-600" />
          Crop Image Before Upload
        </CardTitle>
        <CardDescription>
          Crop your image to get the perfect frame before uploading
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
          <div className="flex gap-2 flex-wrap items-center">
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
          <div className="relative bg-gray-100 rounded-lg overflow-hidden" style={{ aspectRatio: '16/9', maxHeight: '400px' }}>
            {imageUrl && (
              <img
                ref={imageRef}
                src={imageUrl}
                alt="Crop preview"
                className="w-full h-full object-contain"
                onLoad={handleImageLoad}
                style={{
                  filter: previewMode ? 'none' : 'brightness(0.7)',
                }}
              />
            )}
            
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
                  <div className="absolute inset-0 bg-black/40"></div>
                  
                  {/* Crop selection */}
                  <div
                    className="absolute border-2 border-white bg-transparent shadow-lg"
                    style={{
                      left: `${cropArea.x}%`,
                      top: `${cropArea.y}%`,
                      width: `${cropArea.width}%`,
                      height: `${cropArea.height}%`,
                      boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.4)',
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
                <div className="bg-white p-4 rounded-lg shadow-lg max-w-sm">
                  <div className="text-sm text-muted-foreground mb-2 text-center">Crop Preview</div>
                  <div
                    className="border rounded overflow-hidden bg-gray-50"
                    style={{
                      width: '200px',
                      height: `${Math.min(200 * (cropArea.height / cropArea.width), 150)}px`,
                    }}
                  >
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-sm text-gray-500">
                      {Math.round(cropArea.width)}% × {Math.round(cropArea.height)}%
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Simple Controls */}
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
                min={5}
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
                min={5}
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

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onCancel}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleApplyCrop}
              disabled={cropArea.width < 5 || cropArea.height < 5}
              className="flex-1"
              size="lg"
            >
              <Save className="mr-2 h-4 w-4" />
              Apply Crop & Continue
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
