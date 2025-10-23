import React, { useState, useEffect, useMemo, useRef } from "react";
import { Button } from "@/components/ui/button";
import TranslatedText from "@/components/TranslatedText";
import { formatImageUrl } from "@/lib/utils";
import { FormattedImage } from "@/components/ui/formatted-image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroImage } from "@shared/schema";
import { ReactNode } from "react";

interface HeroSectionProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  imageUrl?: string;
  images?: HeroImage[];
  showButton?: boolean;
  buttonText?: string;
  height?: 'sm' | 'md' | 'lg';
  fallbackImage?: string;
  isLoading?: boolean;
}

export default function HeroSection({
  title,
  subtitle,
  description,
  imageUrl,
  images = [],
  showButton = true,
  buttonText,
  height = 'lg',
  fallbackImage,
  isLoading = false,
}: HeroSectionProps) {
  const heightClasses = {
    sm: 'h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px]',
    md: 'h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] xl:h-[580px] 2xl:h-[600px]',
    lg: 'h-[500px] sm:h-[520px] md:h-[540px] lg:h-[560px] xl:h-[580px] 2xl:h-[600px]',
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState<'landscape' | 'portrait' | 'square'>('landscape');
  const [visualEffect, setVisualEffect] = useState<'fade' | 'slide' | 'zoom' | 'blur' | 'rotate' | 'spiral' | 'ripple' | 'wave' | 'crystal' | 'phoenix'>('fade');
  const [overlayEffect, setOverlayEffect] = useState<'gradient' | 'particles' | 'divine' | 'classic' | 'cosmic' | 'temple' | 'mystical' | 'aurora' | 'mandala'>('classic');
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const heroImages = images;
  const hasMultipleImages = heroImages && heroImages.length > 1;
  const [imageLoaded, setImageLoaded] = useState(false);
  const fadeClass = imageLoaded ? 'opacity-100' : 'opacity-0';
    // Filter and validate images
  const validImages = useMemo(() => {
    if (!heroImages || heroImages.length === 0) {
      return [];
    }

    return heroImages.filter(image => {
      // Check if image object is valid
      if (!image || typeof image !== 'object') {
        console.warn('Invalid image object:', image);
        return false;
      }

      // Check if imageUrl exists and is valid
      if (!image.imageUrl || typeof image.imageUrl !== 'string') {
        console.warn('Invalid or missing imageUrl:', image);
        return false;
      }

      // Check if imageUrl is not a blob URL (these shouldn't be in the database)
      if (image.imageUrl.startsWith('blob:')) {
        console.warn('Found blob URL in database, skipping:', image.imageUrl);
        return false;
      }

      return true;
    });
  }, [heroImages]);

  // Reset current index if it's out of bounds or validImages changes
  useEffect(() => {
    if (validImages.length === 0) {
      setCurrentImageIndex(0);
    } else if (currentImageIndex >= validImages.length) {
      setCurrentImageIndex(0);
    }
  }, [validImages.length, currentImageIndex]);

  // Set up image cycling
  useEffect(() => {
    if (validImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => {
        const nextIndex = (prev + 1) % validImages.length;
        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [validImages.length]);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const scrollProgress = Math.max(0, Math.min(1, -rect.top / rect.height));
        setScrollY(scrollProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get current image with safe fallback
  const currentImage = validImages.length > 0 && currentImageIndex < validImages.length 
    ? validImages[currentImageIndex] 
    : null;

  useEffect(() => {
    if (currentImage) {
      detectImageAspectRatio(formatImageUrl(currentImage.imageUrl));
    } else if (imageUrl) {
      detectImageAspectRatio(formatImageUrl(imageUrl));
    }
  }, [currentImage, imageUrl]);

  const detectImageAspectRatio = (imgSrc: string) => {
    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      if (ratio > 1.3) {
        setImageAspectRatio('landscape');
      } else if (ratio < 0.8) {
        setImageAspectRatio('portrait');
      } else {
        setImageAspectRatio('square');
      }
    };
    img.src = imgSrc;
  };

  const nextImage = () => {
    if (isAnimating || !hasMultipleImages) return;
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % validImages.length);
    }, 200);

    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  const prevImage = () => {
    if (isAnimating || !hasMultipleImages) return;
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + validImages.length) % validImages.length);
    }, 200);

    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  const dynamicHeightClass = heightClasses[height];
    const heightClass = heightClasses[height];
  // Show loading state while images are being fetched
  if (isLoading) {
    return (
      <div className="relative w-full bg-amber-50">
      <div className={`relative w-full ${dynamicHeightClass} overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100`}>
      <section 
        className={`relative overflow-hidden bg-gradient-to-r from-orange-600 to-orange-800 ${heightClass}`}
        role="banner"
        aria-label="Hero section - Loading"
      >
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="animate-pulse mb-4">
              <div className="h-12 bg-white/20 rounded mb-4"></div>
              <div className="h-6 bg-white/20 rounded"></div>
            </div>
          </div>
        </div>
      </section>
      </div>
      </div>
    );
  }

  // If no valid images and no fallback, show a simple colored background
  if (!currentImage && !fallbackImage) {
    return (
      <div className="relative w-full bg-amber-50">
      <div className={`relative w-full ${dynamicHeightClass} overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100`}>
      <section 
        className={`relative overflow-hidden bg-gradient-to-r from-orange-600 to-orange-800 ${heightClass}`}
        role="banner"
        aria-label="Hero section"
      >
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
            {subtitle && (
              <p className="text-xl md:text-2xl text-orange-100">{subtitle}</p>
            )}
          </div>
        </div>
      </section>
      </div>
      </div>
    );
  }


  return (
    <div ref={heroRef} className="relative w-full bg-white overflow-hidden min-h-screen">
      {/* Magazine Split Screen Hero */}
      
      <div className="relative w-full min-h-screen flex flex-col lg:flex-row">
        
        {/* LEFT SIDE - Image Section */}
        <div className="relative w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen overflow-hidden">
          {currentImage && (
            <div 
              className={`absolute inset-0 transition-all duration-1000 ${
                isAnimating ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
              }`}
            >
              {currentImage?.imageUrl?.includes('.mp4') || currentImage?.imageUrl?.includes('.webm') || 
                 currentImage?.imageUrl?.includes('.mov') ? (
                  <video
                    key={currentImageIndex}
                    src={currentImage?.imageUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    onLoadedData={() => setImageLoaded(true)}
                  />
                ) : (
                  <FormattedImage
                    src={currentImage?.imageUrl || fallbackImage || '/images/temple-logo.jpeg'}
                    alt={currentImage?.altText || `${title} - Temple view`}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => {
                      console.error('Failed to load hero image:', currentImage?.imageUrl || fallbackImage);
                      setImageLoaded(true);
                    }}
                  />
                )}
            </div>
          )}
          
          {/* Gradient overlay for image */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-transparent to-black/40"></div>
          
          {/* Image info badge */}
          {currentImage?.title && (
            <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-lg shadow-xl">
              <p className="text-sm font-medium text-orange-600 uppercase tracking-wider mb-1">Featured</p>
              <h3 className="text-lg font-bold text-gray-900">{currentImage.title}</h3>
              {currentImage.description && (
                <p className="text-sm text-gray-600 mt-1">{currentImage.description}</p>
              )}
            </div>
          )}
        </div>

        {/* CENTER DIVIDER - Vertical line with Om symbol */}
        <div className="hidden lg:flex absolute left-1/2 top-0 bottom-0 -translate-x-1/2 z-30 items-center justify-center">
          <div className="relative w-px h-full bg-gradient-to-b from-transparent via-orange-400 to-transparent">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-6 shadow-2xl ring-4 ring-orange-500/20">
              <div className="text-5xl animate-pulse">🕉️</div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Content Section */}
        <div className="relative w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 flex items-center justify-center px-8 md:px-12 lg:px-16 py-16">
          
          <div className="max-w-2xl">
            
            {/* Issue/Date label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-orange-400"></div>
              <p className="text-xs font-bold text-orange-600 uppercase tracking-widest">Temple Showcase</p>
              <div className="h-px flex-1 bg-orange-400"></div>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-gray-900 leading-[0.9] mb-8 tracking-tight">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>

            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-orange-700 mb-6 italic">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>

            {/* Decorative accent */}
            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mb-8"></div>

            {/* Description */}
            {(description || !title) && (
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10 font-light">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}

            {/* CTA Button */}
            {showButton && (
              <div className="mb-12">
                <Button 
                  size="lg" 
                  className="h-16 px-12 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                  data-testid="button-hero-cta"
                >
                  {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                </Button>
              </div>
            )}

            {/* Gallery Navigation */}
            {hasMultipleImages && (
              <div className="border-t border-orange-300 pt-8">
                <p className="text-sm font-semibold text-orange-600 uppercase tracking-wider mb-4">Gallery</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={prevImage}
                    disabled={isAnimating}
                    className={`${
                      isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-orange-600'
                    } bg-orange-500 text-white p-2 rounded-lg shadow-md transition-all duration-300`}
                    aria-label="Previous image"
                    data-testid="button-prev-image"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={3} />
                  </button>

                  <div className="flex gap-2 flex-1">
                    {validImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          if (index === currentImageIndex || isAnimating) return;
                          setIsAnimating(true);
                          setTimeout(() => setCurrentImageIndex(index), 300);
                          setTimeout(() => setIsAnimating(false), 1000);
                        }}
                        disabled={isAnimating}
                        className={`flex-1 h-2 rounded-full transition-all duration-500 ${
                          index === currentImageIndex 
                            ? 'bg-orange-600 scale-105' 
                            : 'bg-orange-200 hover:bg-orange-400'
                        } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        aria-label={`Go to image ${index + 1}`}
                        data-testid={`button-bar-${index}`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={nextImage}
                    disabled={isAnimating}
                    className={`${
                      isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-orange-600'
                    } bg-orange-500 text-white p-2 rounded-lg shadow-md transition-all duration-300`}
                    aria-label="Next image"
                    data-testid="button-next-image"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={3} />
                  </button>
                </div>

                {/* Image counter */}
                <p className="text-sm text-orange-600 font-medium mt-3">
                  {currentImageIndex + 1} / {validImages.length}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Om Symbol */}
        <div className="lg:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-5 shadow-2xl ring-4 ring-orange-500/20">
          <div className="text-4xl animate-pulse">🕉️</div>
        </div>
      </div>
    </div>
  );
}