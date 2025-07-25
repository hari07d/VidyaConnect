import path from 'path';
import fs from 'fs';
import { CropSuggestion, ImageAnalysis } from '@shared/schema';

// Canvas module variables
let canvasAvailable = false;
let Canvas: any, createCanvas: any, Image: any, loadImage: any;

// Initialize canvas module
async function initializeCanvas() {
  if (canvasAvailable) return true;
  
  try {
    const canvasModule = await import('canvas');
    Canvas = canvasModule.Canvas;
    createCanvas = canvasModule.createCanvas;
    Image = canvasModule.Image;
    loadImage = canvasModule.loadImage;
    canvasAvailable = true;
    console.log('✓ Canvas library loaded successfully for image analysis');
    return true;
  } catch (error) {
    console.log('⚠ Canvas library not available - using fallback image analysis');
    canvasAvailable = false;
    return false;
  }
}

export class ImageAnalysisService {
  /**
   * Analyze an image and generate crop suggestions
   */
  static async analyzeImage(imagePath: string): Promise<{
    analysis: ImageAnalysis;
    cropSuggestions: CropSuggestion[];
  }> {
    try {
      // Check if the image file exists
      const fullPath = path.join(process.cwd(), imagePath.startsWith('/') ? imagePath.substring(1) : imagePath);
      
      if (!fs.existsSync(fullPath)) {
        throw new Error(`Image file not found: ${fullPath}`);
      }

      // Try to initialize canvas
      await initializeCanvas();

      // If canvas is available, use advanced analysis
      if (canvasAvailable) {
        return await this.performCanvasAnalysis(fullPath, imagePath);
      } else {
        // Use fallback analysis without canvas
        return await this.performFallbackAnalysis(fullPath, imagePath);
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      throw error;
    }
  }

  /**
   * Perform advanced image analysis using canvas
   */
  private static async performCanvasAnalysis(fullPath: string, imagePath: string): Promise<{
    analysis: ImageAnalysis;
    cropSuggestions: CropSuggestion[];
  }> {
    const image = await loadImage(fullPath);
    const canvas = createCanvas(image.width, image.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0);

    // Perform image analysis
    const analysis = await this.performImageAnalysis(image, canvas, ctx);
    
    // Generate crop suggestions based on analysis
    const cropSuggestions = this.generateCropSuggestions(analysis, image.width, image.height);

    console.log(`Advanced image analysis complete for ${imagePath}:`, {
      aspectRatio: analysis.aspectRatio,
      dominantColors: analysis.dominantColors.length,
      focusPoints: analysis.focusPoints.length,
      suggestedCrops: cropSuggestions.length
    });

    return { analysis, cropSuggestions };
  }

  /**
   * Perform basic image analysis without canvas (fallback)
   */
  private static async performFallbackAnalysis(fullPath: string, imagePath: string): Promise<{
    analysis: ImageAnalysis;
    cropSuggestions: CropSuggestion[];
  }> {
    // Get basic file information
    const stats = fs.statSync(fullPath);
    
    // Create basic analysis without pixel-level data
    const analysis: ImageAnalysis = {
      aspectRatio: 1.5, // Default landscape ratio
      dominantColors: ['rgb(100,100,100)', 'rgb(150,150,150)', 'rgb(200,200,200)'],
      brightness: 0.5,
      contrast: 0.6,
      focusPoints: [
        { x: 50, y: 40, strength: 0.7, type: 'center-focus' },
        { x: 33, y: 33, strength: 0.5, type: 'rule-of-thirds' },
        { x: 67, y: 67, strength: 0.5, type: 'rule-of-thirds' }
      ],
      compositionType: 'rule-of-thirds'
    };
    
    // Generate standard crop suggestions
    const cropSuggestions = this.generateCropSuggestions(analysis, 1920, 1080);

    console.log(`Basic image analysis complete for ${imagePath} (canvas not available):`, {
      aspectRatio: analysis.aspectRatio,
      dominantColors: analysis.dominantColors.length,
      focusPoints: analysis.focusPoints.length,
      suggestedCrops: cropSuggestions.length
    });

    return { analysis, cropSuggestions };
  }

  /**
   * Perform comprehensive image analysis
   */
  private static async performImageAnalysis(
    image: Image,
    canvas: Canvas,
    ctx: CanvasRenderingContext2D
  ): Promise<ImageAnalysis> {
    const width = image.width;
    const height = image.height;
    const aspectRatio = width / height;

    // Get image data for pixel analysis
    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;

    // Analyze colors and brightness
    const colorAnalysis = this.analyzeColors(pixels);
    
    // Detect focus points using edge detection and contrast
    const focusPoints = this.detectFocusPoints(pixels, width, height);
    
    // Analyze composition
    const compositionType = this.analyzeComposition(focusPoints, width, height);

    return {
      aspectRatio,
      dominantColors: colorAnalysis.dominantColors,
      brightness: colorAnalysis.brightness,
      contrast: colorAnalysis.contrast,
      focusPoints,
      compositionType,
      // Note: Face and object detection would require additional libraries
      // For now, we'll focus on composition-based analysis
    };
  }

  /**
   * Analyze colors, brightness, and contrast
   */
  private static analyzeColors(pixels: Uint8ClampedArray) {
    const colorMap = new Map<string, number>();
    let totalBrightness = 0;
    let totalContrast = 0;
    const sampleRate = 10; // Sample every 10th pixel for performance

    for (let i = 0; i < pixels.length; i += 4 * sampleRate) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      
      // Calculate brightness (0-1)
      const brightness = (r + g + b) / (3 * 255);
      totalBrightness += brightness;

      // Simplified color quantization for dominant colors
      const quantizedR = Math.floor(r / 32) * 32;
      const quantizedG = Math.floor(g / 32) * 32;
      const quantizedB = Math.floor(b / 32) * 32;
      const colorKey = `rgb(${quantizedR},${quantizedG},${quantizedB})`;
      
      colorMap.set(colorKey, (colorMap.get(colorKey) || 0) + 1);
    }

    const pixelCount = pixels.length / (4 * sampleRate);
    const averageBrightness = totalBrightness / pixelCount;
    
    // Get top 5 dominant colors
    const sortedColors = Array.from(colorMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([color]) => color);

    // Simple contrast calculation (could be improved)
    const contrast = Math.min(1, Math.abs(averageBrightness - 0.5) * 2);

    return {
      dominantColors: sortedColors,
      brightness: averageBrightness,
      contrast: contrast
    };
  }

  /**
   * Detect focus points using simplified edge detection
   */
  private static detectFocusPoints(
    pixels: Uint8ClampedArray,
    width: number,
    height: number
  ): Array<{ x: number; y: number; strength: number; type: string }> {
    const focusPoints: Array<{ x: number; y: number; strength: number; type: string }> = [];
    const gridSize = 50; // Analyze in 50x50 pixel grids
    
    for (let y = 0; y < height - gridSize; y += gridSize) {
      for (let x = 0; x < width - gridSize; x += gridSize) {
        const strength = this.calculateRegionInterest(pixels, x, y, gridSize, width, height);
        
        if (strength > 0.3) { // Threshold for interesting regions
          focusPoints.push({
            x: (x + gridSize / 2) / width * 100, // Convert to percentage
            y: (y + gridSize / 2) / height * 100,
            strength,
            type: strength > 0.7 ? 'high-contrast' : 'moderate-interest'
          });
        }
      }
    }

    // Sort by strength and keep top focus points
    return focusPoints
      .sort((a, b) => b.strength - a.strength)
      .slice(0, 8); // Keep top 8 focus points
  }

  /**
   * Calculate interest level of a region based on contrast and color variation
   */
  private static calculateRegionInterest(
    pixels: Uint8ClampedArray,
    startX: number,
    startY: number,
    size: number,
    imageWidth: number,
    imageHeight: number
  ): number {
    let totalVariation = 0;
    let pixelCount = 0;
    
    for (let y = startY; y < Math.min(startY + size, imageHeight); y++) {
      for (let x = startX; x < Math.min(startX + size, imageWidth); x++) {
        const index = (y * imageWidth + x) * 4;
        if (index + 3 < pixels.length) {
          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          
          // Check neighbors for edge detection
          if (x > 0 && y > 0) {
            const prevIndex = ((y - 1) * imageWidth + (x - 1)) * 4;
            const prevR = pixels[prevIndex];
            const prevG = pixels[prevIndex + 1];
            const prevB = pixels[prevIndex + 2];
            
            const variation = Math.abs(r - prevR) + Math.abs(g - prevG) + Math.abs(b - prevB);
            totalVariation += variation;
          }
          pixelCount++;
        }
      }
    }
    
    return pixelCount > 0 ? Math.min(1, totalVariation / (pixelCount * 255)) : 0;
  }

  /**
   * Analyze composition type based on focus points
   */
  private static analyzeComposition(
    focusPoints: Array<{ x: number; y: number; strength: number; type: string }>,
    width: number,
    height: number
  ): 'rule-of-thirds' | 'center' | 'diagonal' | 'symmetrical' | 'unknown' {
    if (focusPoints.length === 0) return 'unknown';

    // Check for rule of thirds composition
    const ruleOfThirdsPoints = focusPoints.filter(point => 
      this.isNearRuleOfThirds(point.x, point.y)
    );
    
    if (ruleOfThirdsPoints.length >= 2) return 'rule-of-thirds';

    // Check for centered composition
    const centerPoints = focusPoints.filter(point =>
      point.x > 30 && point.x < 70 && point.y > 30 && point.y < 70
    );
    
    if (centerPoints.length >= focusPoints.length / 2) return 'center';

    // Check for diagonal composition
    const diagonalPoints = focusPoints.filter(point =>
      Math.abs((point.x - point.y)) < 20 || Math.abs((point.x + point.y - 100)) < 20
    );
    
    if (diagonalPoints.length >= 2) return 'diagonal';

    return 'unknown';
  }

  /**
   * Check if a point is near rule of thirds lines
   */
  private static isNearRuleOfThirds(x: number, y: number): boolean {
    const tolerance = 10;
    const thirdX1 = 33.33;
    const thirdX2 = 66.67;
    const thirdY1 = 33.33;
    const thirdY2 = 66.67;

    return (
      Math.abs(x - thirdX1) < tolerance || Math.abs(x - thirdX2) < tolerance ||
      Math.abs(y - thirdY1) < tolerance || Math.abs(y - thirdY2) < tolerance
    );
  }

  /**
   * Generate intelligent crop suggestions based on analysis
   */
  private static generateCropSuggestions(
    analysis: ImageAnalysis,
    originalWidth: number,
    originalHeight: number
  ): CropSuggestion[] {
    const suggestions: CropSuggestion[] = [];
    const aspectRatio = analysis.aspectRatio;

    // Generate landscape crop suggestions
    if (aspectRatio >= 1.2) {
      suggestions.push({
        id: 'landscape-optimal',
        type: 'landscape',
        confidence: 0.9,
        cropArea: { x: 10, y: 15, width: 80, height: 70 },
        reasoning: 'Optimized landscape crop maintaining key composition elements',
        focusPoints: analysis.focusPoints
      });
    }

    // Generate portrait crop suggestions
    if (aspectRatio <= 0.8 || analysis.focusPoints.some(p => p.x > 25 && p.x < 75)) {
      suggestions.push({
        id: 'portrait-focused',
        type: 'portrait',
        confidence: 0.85,
        cropArea: { x: 20, y: 10, width: 60, height: 80 },
        reasoning: 'Portrait crop focusing on central subject matter',
        focusPoints: analysis.focusPoints.filter(p => p.x > 25 && p.x < 75)
      });
    }

    // Generate square crop suggestions
    suggestions.push({
      id: 'square-balanced',
      type: 'square',
      confidence: 0.8,
      cropArea: this.calculateSquareCrop(analysis.focusPoints, aspectRatio),
      reasoning: 'Balanced square crop for social media and uniform display',
      focusPoints: analysis.focusPoints
    });

    // Generate focus-based crop if strong focus points exist
    const strongFocus = analysis.focusPoints.filter(p => p.strength > 0.6);
    if (strongFocus.length > 0) {
      const focusCrop = this.calculateFocusCrop(strongFocus[0], aspectRatio);
      suggestions.push({
        id: 'focus-enhanced',
        type: 'focus',
        confidence: 0.95,
        cropArea: focusCrop,
        reasoning: `Enhanced crop highlighting detected focus point with ${Math.round(strongFocus[0].strength * 100)}% confidence`,
        focusPoints: strongFocus
      });
    }

    // Generate artistic crop based on composition
    if (analysis.compositionType === 'rule-of-thirds') {
      suggestions.push({
        id: 'artistic-thirds',
        type: 'artistic',
        confidence: 0.75,
        cropArea: { x: 5, y: 5, width: 90, height: 90 },
        reasoning: 'Artistic crop preserving rule of thirds composition',
        focusPoints: analysis.focusPoints
      });
    }

    return suggestions.sort((a, b) => b.confidence - a.confidence);
  }

  /**
   * Calculate optimal square crop area based on focus points
   */
  private static calculateSquareCrop(
    focusPoints: Array<{ x: number; y: number; strength: number }>,
    aspectRatio: number
  ): { x: number; y: number; width: number; height: number } {
    if (focusPoints.length === 0) {
      return { x: 25, y: 25, width: 50, height: 50 };
    }

    // Find center of mass of focus points
    const avgX = focusPoints.reduce((sum, p) => sum + p.x * p.strength, 0) / 
                 focusPoints.reduce((sum, p) => sum + p.strength, 0);
    const avgY = focusPoints.reduce((sum, p) => sum + p.y * p.strength, 0) / 
                 focusPoints.reduce((sum, p) => sum + p.strength, 0);

    // Calculate square crop centered on focus area
    const size = aspectRatio > 1 ? 60 : 70; // Adjust size based on original aspect ratio
    const x = Math.max(0, Math.min(100 - size, avgX - size / 2));
    const y = Math.max(0, Math.min(100 - size, avgY - size / 2));

    return { x, y, width: size, height: size };
  }

  /**
   * Calculate focus-enhanced crop area
   */
  private static calculateFocusCrop(
    focusPoint: { x: number; y: number; strength: number },
    aspectRatio: number
  ): { x: number; y: number; width: number; height: number } {
    // Create crop area centered on focus point
    const cropWidth = aspectRatio > 1.5 ? 70 : 80;
    const cropHeight = aspectRatio < 0.7 ? 70 : 80;
    
    const x = Math.max(0, Math.min(100 - cropWidth, focusPoint.x - cropWidth / 2));
    const y = Math.max(0, Math.min(100 - cropHeight, focusPoint.y - cropHeight / 2));

    return { x, y, width: cropWidth, height: cropHeight };
  }

  /**
   * Apply a crop to an image and save the cropped version
   */
  static async applyCrop(
    originalImagePath: string,
    crop: CropSuggestion,
    outputPath: string
  ): Promise<string> {
    // Try to initialize canvas
    await initializeCanvas();
    
    if (!canvasAvailable) {
      throw new Error('Image cropping not available: Canvas library not loaded. Please install system dependencies for canvas.');
    }

    try {
      const fullInputPath = path.join(process.cwd(), 
        originalImagePath.startsWith('/') ? originalImagePath.substring(1) : originalImagePath
      );
      
      const image = await loadImage(fullInputPath);
      const originalWidth = image.width;
      const originalHeight = image.height;

      // Calculate actual pixel coordinates from percentages
      const cropX = Math.round((crop.cropArea.x / 100) * originalWidth);
      const cropY = Math.round((crop.cropArea.y / 100) * originalHeight);
      const cropWidth = Math.round((crop.cropArea.width / 100) * originalWidth);
      const cropHeight = Math.round((crop.cropArea.height / 100) * originalHeight);

      // Create canvas for cropped image
      const canvas = createCanvas(cropWidth, cropHeight);
      const ctx = canvas.getContext('2d');

      // Draw cropped portion
      ctx.drawImage(
        image,
        cropX, cropY, cropWidth, cropHeight, // Source rectangle
        0, 0, cropWidth, cropHeight // Destination rectangle
      );

      // Save cropped image
      const fullOutputPath = path.join(process.cwd(), 
        outputPath.startsWith('/') ? outputPath.substring(1) : outputPath
      );
      
      const buffer = canvas.toBuffer('image/jpeg', { quality: 0.9 });
      fs.writeFileSync(fullOutputPath, buffer);

      console.log(`Cropped image saved: ${outputPath}`);
      return outputPath;
    } catch (error) {
      console.error('Error applying crop:', error);
      throw error;
    }
  }
}