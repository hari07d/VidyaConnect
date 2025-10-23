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
    <div ref={heroRef} className="relative w-full bg-black overflow-hidden">
      {/* Cinematic Widescreen Hero */}
      
      {/* Letterbox Container - 21:9 Aspect Ratio */}
      <div className="relative w-full" style={{ paddingBottom: '42.857%', minHeight: '600px' }}>
        
        {/* Background Image Layer */}
        <div className="absolute inset-0">
          {currentImage && (
            <div 
              className={`absolute inset-0 transition-opacity duration-1000 ${
                isAnimating ? 'opacity-0' : 'opacity-100'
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
                    className="w-full h-full object-cover"
                    style={{ 
                      transform: `scale(${1 + scrollY * 0.05})`,
                    }}
                    onLoad={() => setImageLoaded(true)}
                    onError={() => {
                      console.error('Failed to load hero image:', currentImage?.imageUrl || fallbackImage);
                      setImageLoaded(true);
                    }}
                  />
                )}
            </div>
          )}
          
          {/* Cinematic overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60"></div>
          
          {/* Film grain effect */}
          <div className="absolute inset-0 opacity-10 mix-blend-overlay" 
               style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'6.5\' numOctaves=\'3\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")' }}
          ></div>
        </div>

        {/* Content Container */}
        <div className="absolute inset-0 flex items-center justify-center px-8 md:px-16 lg:px-24">
          <div className="relative z-20 max-w-6xl w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Side - Main Content */}
              <div className="text-white space-y-6">
                {/* Om Symbol with glow */}
                <div className="text-6xl md:text-7xl mb-4 animate-pulse drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]">
                  🕉️
                </div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-2xl">
                  {title ? (
                    <span className="block bg-gradient-to-r from-orange-300 via-amber-200 to-orange-400 bg-clip-text text-transparent">
                      {title}
                    </span>
                  ) : (
                    <TranslatedText 
                      textKey="heroTitle" 
                      as="span" 
                      className="block bg-gradient-to-r from-orange-300 via-amber-200 to-orange-400 bg-clip-text text-transparent" 
                    />
                  )}
                </h1>

                <div className="h-1 w-32 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>

                <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-orange-100">
                  {subtitle ? (
                    <span className="block">{subtitle}</span>
                  ) : (
                    <TranslatedText textKey="heroSubtitle" as="span" className="block" />
                  )}
                </h2>

                {(description || !title) && (
                  <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl">
                    {description ? (
                      <span className="block">{description}</span>
                    ) : (
                      <TranslatedText textKey="heroDescription" as="span" className="block" />
                    )}
                  </p>
                )}

                {showButton && (
                  <div className="pt-4">
                    <Button 
                      size="lg" 
                      className="h-16 px-12 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-xl shadow-2xl shadow-orange-500/50 hover:shadow-orange-600/70 hover:scale-105 transition-all duration-300 border-2 border-orange-400/30"
                      data-testid="button-hero-cta"
                    >
                      {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                    </Button>
                  </div>
                )}
              </div>

              {/* Right Side - Image Preview Cards */}
              {hasMultipleImages && (
                <div className="hidden lg:grid grid-cols-2 gap-4">
                  {validImages.slice(0, 4).map((image, index) => {
                    const isActive = index === currentImageIndex;
                    return (
                      <button
                        key={image.id || index}
                        onClick={() => {
                          if (index === currentImageIndex || isAnimating) return;
                          setIsAnimating(true);
                          setTimeout(() => setCurrentImageIndex(index), 300);
                          setTimeout(() => setIsAnimating(false), 1000);
                        }}
                        disabled={isAnimating}
                        className={`group relative aspect-video rounded-lg overflow-hidden transition-all duration-500 ${
                          isActive 
                            ? 'ring-4 ring-orange-500 shadow-2xl shadow-orange-500/50 scale-105' 
                            : 'ring-2 ring-white/20 hover:ring-orange-400 hover:scale-105'
                        } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        data-testid={`preview-card-${index}`}
                      >
                        <FormattedImage
                          src={image.imageUrl}
                          alt={image.altText || `Preview ${index + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
                          isActive ? 'opacity-50' : 'opacity-70 group-hover:opacity-50'
                        }`}></div>
                        
                        {isActive && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse">
                              Playing
                            </div>
                          </div>
                        )}
                        
                        {image.title && (
                          <div className="absolute bottom-2 left-2 right-2 text-white text-sm font-medium drop-shadow-lg truncate">
                            {image.title}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        {hasMultipleImages && (
          <div className="absolute bottom-8 left-0 right-0 z-30 flex items-center justify-center gap-6 lg:gap-8">
            <button
              onClick={prevImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:scale-110 hover:bg-orange-600'
              } bg-white/10 backdrop-blur-md border-2 border-white/30 text-white p-3 rounded-full shadow-2xl transition-all duration-300`}
              aria-label="Previous image"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={3} />
            </button>
            
            <div className="flex space-x-3 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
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
                  className={`transition-all duration-500 ${
                    index === currentImageIndex 
                      ? 'w-12 h-3 bg-orange-500' 
                      : 'w-3 h-3 bg-white/40 hover:bg-white/80'
                  } rounded-full ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  aria-label={`Go to image ${index + 1}`}
                  data-testid={`button-dot-${index}`}
                />
              ))}
            </div>

            <button
              onClick={nextImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:scale-110 hover:bg-orange-600'
              } bg-white/10 backdrop-blur-md border-2 border-white/30 text-white p-3 rounded-full shadow-2xl transition-all duration-300`}
              aria-label="Next image"
              data-testid="button-next-image"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={3} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}