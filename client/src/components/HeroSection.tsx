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
    <div ref={heroRef} className="relative w-full bg-gradient-to-br from-amber-50 to-orange-50 overflow-hidden min-h-[700px] lg:min-h-[800px]">
      {/* Diagonal Split Hero */}
      
      <div className="relative w-full h-full min-h-[700px] lg:min-h-[800px]">
        
        {/* Image Section - Left Side with Diagonal Cut */}
        <div className="absolute inset-0 lg:clip-diagonal-left overflow-hidden">
          {currentImage && (
            <div 
              className={`absolute inset-0 transition-opacity duration-1000 ${
                isAnimating ? 'opacity-0' : 'opacity-100'
              }`}
              style={{
                transform: `scale(${1 + scrollY * 0.1})`,
              }}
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
                    className="w-full h-full object-cover"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => {
                      console.error('Failed to load hero image:', currentImage?.imageUrl || fallbackImage);
                      setImageLoaded(true);
                    }}
                  />
                )}
            </div>
          )}
          
          {/* Diagonal gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 via-transparent to-black/50"></div>
          
          {/* Navigation for images - on image side */}
          {hasMultipleImages && (
            <div className="absolute bottom-8 left-8 right-8 z-20 flex items-center justify-between">
              <button
                onClick={prevImage}
                disabled={isAnimating}
                className={`${
                  isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
                } bg-white/90 hover:bg-white text-orange-700 p-3 rounded-full shadow-xl transition-all duration-300`}
                aria-label="Previous image"
                data-testid="button-prev-image"
              >
                <ChevronLeft className="w-6 h-6" strokeWidth={3} />
              </button>
              
              <div className="flex space-x-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full">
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
                    className={`rounded-full transition-all duration-500 ${
                      index === currentImageIndex 
                        ? 'w-10 h-3 bg-orange-500' 
                        : 'w-3 h-3 bg-white/60 hover:bg-white'
                    } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    aria-label={`Go to image ${index + 1}`}
                    data-testid={`button-dot-${index}`}
                  />
                ))}
              </div>

              <button
                onClick={nextImage}
                disabled={isAnimating}
                className={`${
                  isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
                } bg-white/90 hover:bg-white text-orange-700 p-3 rounded-full shadow-xl transition-all duration-300`}
                aria-label="Next image"
                data-testid="button-next-image"
              >
                <ChevronRight className="w-6 h-6" strokeWidth={3} />
              </button>
            </div>
          )}
        </div>

        {/* Content Section - Right Side with Diagonal Cut */}
        <div className="absolute inset-0 lg:clip-diagonal-right bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 flex items-center justify-center lg:justify-end">
          <div className="relative z-10 px-6 py-12 lg:py-16 lg:pr-16 xl:pr-24 max-w-2xl text-white">
            
            {/* Decorative elements */}
            <div className="absolute -top-8 -right-8 text-9xl opacity-5 pointer-events-none">🕉️</div>
            
            {/* Om Symbol */}
            <div className="text-6xl md:text-7xl mb-6 text-orange-100">🕉️</div>
            
            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 leading-tight drop-shadow-lg text-white">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>

            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mb-6 text-orange-50 drop-shadow-md">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>

            {/* Description */}
            {(description || !title) && (
              <p className="text-lg md:text-xl leading-relaxed mb-8 text-white/95 drop-shadow-sm">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}

            {/* Decorative divider */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 bg-white/30"></div>
              <span className="text-orange-100 text-2xl">✨</span>
              <div className="h-px flex-1 bg-white/30"></div>
            </div>

            {/* CTA Button */}
            {showButton && (
              <Button 
                size="lg" 
                className="h-14 px-10 bg-white text-orange-700 hover:bg-orange-50 font-bold text-lg shadow-2xl hover:shadow-orange-900/50 hover:scale-105 transition-all duration-300"
                data-testid="button-hero-cta"
              >
                {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Layout Override - Stack vertically on small screens */}
        <style>{`
          @media (max-width: 1023px) {
            .lg\\:clip-diagonal-left {
              clip-path: none !important;
              position: relative !important;
              height: 400px;
            }
            .lg\\:clip-diagonal-right {
              clip-path: none !important;
              position: relative !important;
              margin-top: 0;
            }
          }
          
          @media (min-width: 1024px) {
            .lg\\:clip-diagonal-left {
              clip-path: polygon(0 0, 60% 0, 48% 100%, 0 100%);
            }
            .lg\\:clip-diagonal-right {
              clip-path: polygon(48% 0, 100% 0, 100% 100%, 60% 100%);
            }
          }
        `}</style>
      </div>
    </div>
  );
}