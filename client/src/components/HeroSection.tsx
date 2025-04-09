import { Button } from "@/components/ui/button";
import TranslatedText from "@/components/TranslatedText";
import { formatImageUrl } from "@/lib/utils";
import { FormattedImage } from "@/components/ui/formatted-image";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  showButton?: boolean;
  buttonText?: string;
  height?: 'sm' | 'md' | 'lg';
}

export default function HeroSection({
  title,
  subtitle,
  description,
  imageUrl = '/attached_assets/FB_IMG_1621519563855.jpg',
  showButton = true,
  buttonText,
  height = 'lg',
}: HeroSectionProps) {
  // Map height prop to appropriate min-height values
  const heightClasses = {
    sm: 'min-h-[30vh]',
    md: 'min-h-[50vh]',
    lg: 'min-h-[70vh]',
  };

  return (
    <div className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/90 z-10" />
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
            {title ? (
              <span className="block">{title}</span>
            ) : (
              <TranslatedText textKey="heroTitle" as="span" className="block" />
            )}
          </h1>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground">
            {subtitle ? (
              <span className="block">{subtitle}</span>
            ) : (
              <TranslatedText textKey="heroSubtitle" as="span" className="block" />
            )}
          </h2>
          
          {(description || !title) && (
            <p className="text-lg text-muted-foreground">
              {description ? (
                <span className="block">{description}</span>
              ) : (
                <TranslatedText textKey="heroDescription" as="span" className="block" />
              )}
            </p>
          )}
          
          {showButton && (
            <Button size="lg" className="mt-8">
              {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
            </Button>
          )}
        </div>
      </div>
      
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-20">
          <FormattedImage 
            src={imageUrl} 
            alt="Hero background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
      </div>
    </div>
  );
}
