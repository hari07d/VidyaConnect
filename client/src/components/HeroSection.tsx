import React, { useState, useEffect, useMemo } from "react";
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
    <div className="relative w-full bg-amber-50">
      <div className={`relative w-full ${dynamicHeightClass} overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100`}>
        {currentImage && (
          <>
            <div className={`absolute inset-0 transition-all duration-1000 ${
              isAnimating 
                ? visualEffect === 'zoom' ? 'scale-125 opacity-40' 
                : visualEffect === 'slide' ? 'translate-x-8 opacity-40'
                : visualEffect === 'rotate' ? 'rotate-1 scale-105 opacity-40'
                : visualEffect === 'blur' ? 'scale-105 opacity-30'
                : visualEffect === 'spiral' ? 'rotate-12 scale-110 opacity-35'
                : visualEffect === 'ripple' ? 'scale-150 opacity-25'
                : visualEffect === 'wave' ? 'skew-x-3 scale-105 opacity-40'
                : visualEffect === 'crystal' ? 'scale-110 rotate-2 opacity-30'
                : visualEffect === 'phoenix' ? 'scale-120 rotate-6 opacity-20'
                : 'scale-110 opacity-50'
                : 'scale-100 opacity-100'
            }`}>
              {currentImage?.imageUrl?.includes('.mp4') ||                  currentImage?.imageUrl?.includes('.webm') || 
                 currentImage?.imageUrl?.includes('.mov') ? (
                  <video
                    key={currentImageIndex}
                    src={currentImage?.imageUrl}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                      fadeClass
                    }`}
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
                      className="w-full h-full object-cover transition-all duration-1000"
                      loading="eager"
                      onLoad={() => setImageLoaded(true)}
                      onError={() => {
                        console.error('Failed to load hero image:', currentImage?.imageUrl || fallbackImage);
                        setImageLoaded(true); // Still set to true to show content
                      }}
                    />
                )}
            </div>

            {/* Dynamic overlay effects */}
            {overlayEffect === 'gradient' && (
              <>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-orange-900/30 via-transparent to-amber-900/40"></div>
              </>
            )}

            {overlayEffect === 'particles' && (
              <>
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-blue-900/20 to-orange-900/40"></div>
                <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-amber-900/30 to-red-900/50"></div>
                <div className="absolute inset-0" style={{
                  background: 'radial-gradient(circle at 20% 80%, rgba(255,215,0,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,140,0,0.1) 0%, transparent 50%)'
                }}></div>
              </>
            )}

            {overlayEffect === 'divine' && (
              <>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-amber-900/20 to-orange-500/10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-red-900/30 via-transparent to-yellow-900/30"></div>
                <div className="absolute inset-0" style={{
                  background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.05) 0%, transparent 70%)'
                }}></div>
              </>
            )}

            {overlayEffect === 'classic' && (
              <>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-orange-900/30 via-transparent to-amber-900/40"></div>
              </>
            )}

            {hasMultipleImages && (
              <>
                <button
                  onClick={prevImage}
                  disabled={isAnimating}
                  className={`absolute left-[16px] sm:left-[24px] md:left-[40px] top-1/2 transform -translate-y-1/2 z-30 ${
                    isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
                  } bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white p-[8px] sm:p-[12px] md:p-[16px] rounded-full shadow-lg border border-white/20 transition-all duration-300`}
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-[20px] h-[20px] sm:w-[28px] sm:h-[28px] md:w-[40px] md:h-[40px]" strokeWidth={3} />
                </button>

                <button
                  onClick={nextImage}
                  disabled={isAnimating}
                  className={`absolute right-[16px] sm:right-[24px] md:right-[40px] top-1/2 transform -translate-y-1/2 z-30 ${
                    isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
                  } bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white p-[8px] sm:p-[12px] md:p-[16px] rounded-full shadow-lg border border-white/20 transition-all duration-300`}
                  aria-label="Next image"
                >
                  <ChevronRight className="w-[20px] h-[20px] sm:w-[28px] sm:h-[28px] md:w-[40px] md:h-[40px]" strokeWidth={3} />
                </button>

                <div className="absolute bottom-[16px] sm:bottom-[24px] md:bottom-[40px] left-1/2 transform -translate-x-1/2 z-30 flex flex-col items-center space-y-3">
                  {/* Visual effect indicator */}
                  <div className="bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                    <span className="text-white/80 text-xs font-medium">
                      {visualEffect === 'fade' ? '✨ Fade' : 
                       visualEffect === 'slide' ? '🌊 Slide' :
                       visualEffect === 'zoom' ? '🔍 Zoom' :
                       visualEffect === 'blur' ? '💫 Blur' : 
                       visualEffect === 'rotate' ? '🌀 Rotate' :
                       visualEffect === 'spiral' ? '🌪️ Spiral' :
                       visualEffect === 'ripple' ? '💧 Ripple' :
                       visualEffect === 'wave' ? '🌊 Wave' :
                       visualEffect === 'crystal' ? '💎 Crystal' : '🔥 Phoenix'} • 
                      {overlayEffect === 'gradient' ? 'Classic' :
                       overlayEffect === 'particles' ? 'Cosmic' :
                       overlayEffect === 'divine' ? 'Divine' :
                       overlayEffect === 'classic' ? 'Traditional' :
                       overlayEffect === 'cosmic' ? 'Stellar' :
                       overlayEffect === 'temple' ? 'Sacred' :
                       overlayEffect === 'mystical' ? 'Mystical' :
                       overlayEffect === 'aurora' ? 'Aurora' : 'Mandala'}
                    </span>
                  </div>

                  {/* Image navigation dots */}
                  <div className="flex space-x-[10px] sm:space-x-[16px] md:space-x-[20px] bg-black/40 backdrop-blur-sm px-[16px] py-[8px] sm:px-[24px] sm:py-[12px] md:px-[32px] md:py-[16px] rounded-full border border-white/10 shadow-lg">
                    {validImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          if (index === currentImageIndex || isAnimating) return;
                          setIsAnimating(true);

                          // Change effect on manual navigation
                          const effects: Array<'fade' | 'slide' | 'zoom' | 'blur' | 'rotate' | 'spiral' | 'ripple' | 'wave' | 'crystal' | 'phoenix'> = ['fade', 'slide', 'zoom', 'blur', 'rotate', 'spiral', 'ripple', 'wave', 'crystal', 'phoenix'];
                          const overlays: Array<'gradient' | 'particles' | 'divine' | 'classic' | 'cosmic' | 'temple' | 'mystical' | 'aurora' | 'mandala'> = ['gradient', 'particles', 'divine', 'classic', 'cosmic', 'temple', 'mystical', 'aurora' | 'mandala'];
                          setVisualEffect(effects[Math.floor(Math.random() * effects.length)]);
                          setOverlayEffect(overlays[Math.floor(Math.random() * overlays.length)]);

                          setTimeout(() => {
                            setCurrentImageIndex(index);
                          }, 200);

                          setTimeout(() => {
                            setIsAnimating(false);
                          }, 1000);
                        }}
                        className={`w-[12px] h-[12px] sm:w-[16px] sm:h-[16px] md:w-[24px] md:h-[24px] rounded-full transition-all duration-300 ${
                          index === currentImageIndex 
                            ? 'bg-gradient-to-r from-orange-500 to-yellow-500 scale-125 ring-[2px] md:ring-[3px] ring-white shadow-lg' 
                            : 'bg-white/70 hover:bg-gradient-to-r hover:from-orange-400 hover:to-yellow-400 hover:scale-110'
                        } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        aria-label={`Go to image ${index + 1}`}
                        disabled={isAnimating}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>

      <div className="w-full bg-amber-50 border-t-[3px] sm:border-t-[4px] border-orange-600">
        <div className="container mx-auto px-[16px] sm:px-[20px] py-[24px] sm:py-[32px] md:py-[48px]">
          <div className="text-center max-w-[1000px] mx-auto space-y-[16px] sm:space-y-[24px] md:space-y-[32px]">
            <div className="relative h-[30px] sm:h-[36px] md:h-[40px]">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-orange-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-amber-50 px-[16px] sm:px-[20px] md:px-[24px] text-[24px] sm:text-[28px] md:text-[32px] text-orange-600">
                  🕉️
                </span>
              </div>
            </div>

            <h1 className="text-[24px] sm:text-[28px] md:text-[36px] lg:text-[48px] font-bold tracking-tighter text-orange-800 mt-[16px] sm:mt-[20px] md:mt-[24px]">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>

            <h2 className="text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] text-orange-700">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>

            {(description || !title) && (
              <p className="text-[16px] sm:text-[17px] md:text-[18px] leading-[24px] md:leading-[28px] text-orange-900/80 max-w-[800px] mx-auto">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}

            {showButton && (
              <div className="flex flex-col items-center gap-6">
                <Button size="lg" className="mt-[20px] sm:mt-[24px] md:mt-[32px] h-[40px] sm:h-[48px] md:h-[56px] w-[160px] sm:w-[180px] md:w-[200px] bg-orange-600 hover:bg-orange-700 text-white font-bold text-[16px] sm:text-[17px] md:text-[18px] shadow-lg border border-orange-300/20 hover:scale-105 transition-transform">
                  {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                </Button>
                <div className="mt-2 text-orange-700 italic font-medium">
                  <TranslatedText textKey="spiritualJourneyBegins" className="text-[16px] sm:text-[18px]" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}