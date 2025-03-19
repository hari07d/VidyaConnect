import { Button } from "@/components/ui/button";
import TranslatedText from "@/components/TranslatedText";

export default function HeroSection() {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/90 z-10" />
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
            <TranslatedText textKey="heroTitle" as="span" className="block" />
          </h1>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground">
            <TranslatedText textKey="heroSubtitle" as="span" className="block" />
          </h2>
          
          <p className="text-lg text-muted-foreground">
            <TranslatedText textKey="heroDescription" as="span" className="block" />
          </p>
          
          <Button size="lg" className="mt-8">
            <TranslatedText textKey="heroCTA" />
          </Button>
        </div>
      </div>
      
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/images/temple-bg.jpg')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
      </div>
    </div>
  );
}
