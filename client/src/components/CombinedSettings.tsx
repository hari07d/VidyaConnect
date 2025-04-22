import { useState } from "react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { usePrivacy } from "@/contexts/PrivacyContext";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Eye, 
  Type, 
  Monitor, 
  ScreenShare, 
  MousePointer,
  Keyboard,
  ExternalLink,
  Settings,
  Bell,
  User,
  Shield,
  Globe,
  Mail,
  Save,
  RotateCcw,
  Lock,
  Cookie,
  Database,
  Download,
  Upload,
  Sparkles,
  Accessibility,
  Phone,
  LayoutGrid,
  HelpCircle,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger 
} from "@/components/ui/accordion";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import TranslatedText from "@/components/TranslatedText";
import { useToast } from "@/hooks/use-toast";

export default function CombinedSettings() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  
  // Accessibility settings
  const { 
    highContrast, 
    setHighContrast,
    fontSize,
    setFontSize,
    screenReaderOptimized,
    setScreenReaderOptimized,
    reducedMotion,
    setReducedMotion,
    keyboardMode,
    setKeyboardMode
  } = useAccessibility();
  
  // Privacy settings
  const {
    settings: privacySettings,
    setShareProfileInfo,
    setIncludeInDirectory,
    setAnonymousDonations,
    setAnalyticsCookies,
    setRememberPreferences,
    resetToDefaults,
    exportSettings,
    importSettings
  } = usePrivacy();

  const fontSizeOptions = [
    { value: "sm", label: "Small" },
    { value: "base", label: "Medium" },
    { value: "lg", label: "Large" },
    { value: "xl", label: "Extra Large" },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <div className="absolute -top-1 -right-1 bg-orange-500 w-2 h-2 rounded-full animate-pulse"></div>
          <Settings className="h-5 w-5" />
          <span className="sr-only">Settings</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] h-auto flex flex-col overflow-hidden relative border-orange-300/40 dark:border-orange-700/40">
        {/* Decorative background elements */}
        <div className="absolute -z-10 top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-200 to-orange-300 rounded-full blur-3xl opacity-15"></div>
        <div className="absolute -z-10 bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full blur-3xl opacity-15"></div>
        <div className="absolute -z-10 top-1/2 left-1/3 w-64 h-64 bg-gradient-to-tr from-purple-200 to-pink-200 rounded-full blur-3xl opacity-10"></div>
        
        {/* Decorative temple-themed ornaments */}
        <div className="absolute top-0 right-0 h-28 w-28 opacity-5 pointer-events-none">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
            <path d="M50,0 L100,50 L50,100 L0,50 Z" />
            <circle cx="50" cy="50" r="30" />
            <path d="M20,20 L80,20 L80,80 L20,80 Z" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 h-28 w-28 opacity-5 pointer-events-none">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
            <circle cx="50" cy="50" r="40" />
            <path d="M10,50 L90,50 M50,10 L50,90" strokeWidth="5" stroke="currentColor" fill="none" />
          </svg>
        </div>
        
        <DialogHeader className="pb-4 relative">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full opacity-10"></div>
          <div className="absolute -top-5 left-1/2 w-24 h-24 bg-gradient-to-tr from-purple-300 to-purple-500 rounded-full opacity-5"></div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-300 to-orange-500 rounded-full blur-md opacity-30"></div>
              <div className="p-3 bg-gradient-to-r from-orange-100 to-orange-200 rounded-full shadow-md dark:bg-gradient-to-r dark:from-orange-950 dark:to-orange-900 relative">
                <Settings className="h-7 w-7 text-orange-600 dark:text-orange-400" /> 
              </div>
            </div>
            <div>
              <DialogTitle className="text-3xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-orange-800 dark:from-orange-400 dark:to-orange-300">
                  <TranslatedText textKey="settings.title" defaultText="Settings & Accessibility" />
                </span>
              </DialogTitle>
              <DialogDescription className="mt-1 text-base">
                <TranslatedText 
                  textKey="settings.description" 
                  defaultText="Customize your experience and accessibility preferences" 
                />
              </DialogDescription>
            </div>
          </div>
          
          {/* Decorative line with subtle animation */}
          <div className="w-full h-1 mt-5 relative overflow-hidden rounded-full bg-gradient-to-r from-transparent via-muted/30 to-transparent">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-300/0 via-orange-300/70 to-orange-300/0 -translate-x-full animate-[shimmer_4s_ease-in-out_infinite]"></div>
          </div>
        </DialogHeader>
        
        <Tabs defaultValue="accessibility" className="flex-1 flex flex-col overflow-hidden">
          {/* Enhanced TabsList with animation and depth */}
          <div className="relative px-1 py-2 flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-transparent opacity-50 rounded-t-lg"></div>
            
            {/* Decorative elements for tabs */}
            <div className="absolute -top-3 left-1/4 w-8 h-8 bg-orange-500/10 rounded-full blur-lg"></div>
            <div className="absolute -top-2 right-1/3 w-6 h-6 bg-blue-500/10 rounded-full blur-lg"></div>
            <div className="absolute -top-3 right-1/5 w-7 h-7 bg-purple-500/10 rounded-full blur-lg"></div>
            
            <TabsList className="grid grid-cols-3 w-full p-1 bg-background/90 dark:bg-muted/80 rounded-lg shadow-lg backdrop-blur-md border border-muted/20 relative z-10">
              <TabsTrigger value="accessibility" className="flex items-center justify-center gap-2 relative overflow-hidden py-3 group">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-100/80 to-orange-200/80 dark:from-orange-900/30 dark:to-orange-800/30 opacity-0 group-data-[state=active]:opacity-100 transition-all duration-300"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-orange-600 dark:bg-orange-500 scale-0 group-data-[state=active]:scale-100 transition-transform duration-300"></div>
                <div className="relative flex items-center gap-2">
                  <div className="bg-orange-100/80 dark:bg-orange-900/30 rounded-full p-1.5 shadow-sm transition-colors duration-200 group-data-[state=active]:bg-orange-500/20">
                    <Accessibility className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  <TranslatedText 
                    textKey="settings.accessibility" 
                    defaultText="Accessibility" 
                    className="font-medium text-muted-foreground group-data-[state=active]:text-foreground transition-colors" 
                  />
                </div>
              </TabsTrigger>
              
              <TabsTrigger value="preferences" className="flex items-center justify-center gap-2 relative overflow-hidden py-3 group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100/80 to-blue-200/80 dark:from-blue-900/30 dark:to-blue-800/30 opacity-0 group-data-[state=active]:opacity-100 transition-all duration-300"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-blue-600 dark:bg-blue-500 scale-0 group-data-[state=active]:scale-100 transition-transform duration-300"></div>
                <div className="relative flex items-center gap-2">
                  <div className="bg-blue-100/80 dark:bg-blue-900/30 rounded-full p-1.5 shadow-sm transition-colors duration-200 group-data-[state=active]:bg-blue-500/20">
                    <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <TranslatedText 
                    textKey="settings.preferences" 
                    defaultText="Preferences" 
                    className="font-medium text-muted-foreground group-data-[state=active]:text-foreground transition-colors" 
                  />
                </div>
              </TabsTrigger>
              
              <TabsTrigger value="privacy" className="flex items-center justify-center gap-2 relative overflow-hidden py-3 group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100/80 to-purple-200/80 dark:from-purple-900/30 dark:to-purple-800/30 opacity-0 group-data-[state=active]:opacity-100 transition-all duration-300"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-purple-600 dark:bg-purple-500 scale-0 group-data-[state=active]:scale-100 transition-transform duration-300"></div>
                <div className="relative flex items-center gap-2">
                  <div className="bg-purple-100/80 dark:bg-purple-900/30 rounded-full p-1.5 shadow-sm transition-colors duration-200 group-data-[state=active]:bg-purple-500/20">
                    <Shield className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <TranslatedText 
                    textKey="settings.privacy" 
                    defaultText="Privacy" 
                    className="font-medium text-muted-foreground group-data-[state=active]:text-foreground transition-colors" 
                  />
                </div>
              </TabsTrigger>
            </TabsList>
          </div>
          
          {/* Accessibility Tab */}
          <TabsContent 
            value="accessibility" 
            className="p-4 mt-3 pr-2 custom-scrollbar relative"
            tabIndex={0}
            style={{ maxHeight: "450px", overflowY: "auto" }}
          >
            {/* Decorative pattern */}
            <div className="absolute top-5 right-2 h-40 w-40 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-20 blur-xl -z-10"></div>
            
            <div className="flex flex-col gap-8">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/20 p-5 rounded-lg border border-orange-200/50 dark:border-orange-700/30 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 dark:bg-orange-900/50 rounded-full p-2">
                    <Accessibility className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-orange-800 dark:text-orange-300">
                    <TranslatedText textKey="a11y.featuresTitle" defaultText="Accessibility Features" />
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  <TranslatedText 
                    textKey="a11y.featuresDescription" 
                    defaultText="Adjust these settings to make the temple website more accessible for your needs." 
                  />
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* High Contrast Mode */}
                  <div className="bg-white dark:bg-black/20 rounded-lg p-4 border border-orange-100 dark:border-orange-800/30 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-10 -z-10"></div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-orange-100 dark:bg-orange-900/50 rounded-full p-1.5">
                          <Monitor className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                        </div>
                        <Label htmlFor="high-contrast" className="font-medium">
                          <TranslatedText textKey="a11y.highContrast" defaultText="High Contrast Mode" />
                        </Label>
                      </div>
                      <Switch
                        id="high-contrast"
                        checked={highContrast}
                        onCheckedChange={setHighContrast}
                        aria-label="Toggle high contrast mode"
                        className="data-[state=checked]:bg-orange-600"
                      />
                    </div>
                    <span className="text-sm text-muted-foreground block pl-8">
                      <TranslatedText 
                        textKey="a11y.highContrastDescription" 
                        defaultText="Increases contrast and makes text more visible" 
                      />
                    </span>
                  </div>
                  
                  {/* Screen Reader Optimization */}
                  <div className="bg-white dark:bg-black/20 rounded-lg p-4 border border-orange-100 dark:border-orange-800/30 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-10 -z-10"></div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-orange-100 dark:bg-orange-900/50 rounded-full p-1.5">
                          <ScreenShare className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                        </div>
                        <Label htmlFor="screen-reader" className="font-medium">
                          <TranslatedText 
                            textKey="a11y.screenReader" 
                            defaultText="Screen Reader Optimization" 
                          />
                        </Label>
                      </div>
                      <Switch
                        id="screen-reader"
                        checked={screenReaderOptimized}
                        onCheckedChange={setScreenReaderOptimized}
                        aria-label="Toggle screen reader optimization"
                        className="data-[state=checked]:bg-orange-600"
                      />
                    </div>
                    <span className="text-sm text-muted-foreground block pl-8">
                      <TranslatedText 
                        textKey="a11y.screenReaderDescription" 
                        defaultText="Optimizes content for screen readers and assistive technology" 
                      />
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Font Size Section */}
              <div className="bg-gradient-to-br from-orange-50/70 to-orange-100/70 dark:from-orange-950/30 dark:to-orange-900/20 rounded-lg p-5 border border-orange-200/50 dark:border-orange-800/30 shadow-sm relative overflow-hidden">
                {/* Decorative pattern for font size section */}
                <div className="absolute -z-10 right-0 top-0 w-full h-full opacity-5 pointer-events-none">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <pattern id="fontPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                      <text x="10" y="20" fill="currentColor" fontSize="20px" opacity="0.5">A</text>
                      <text x="25" y="30" fill="currentColor" fontSize="15px" opacity="0.5">a</text>
                    </pattern>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#fontPattern)" />
                  </svg>
                </div>
                
                <div className="absolute -top-10 -right-10 h-32 w-32 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-10 -z-10"></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/60 dark:to-orange-800/60 rounded-full p-2 shadow-sm">
                    <Type className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-orange-800 dark:text-orange-300">
                    <TranslatedText textKey="a11y.fontSize" defaultText="Font Size" />
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-5">
                  <TranslatedText 
                    textKey="a11y.fontSizeDescription" 
                    defaultText="Adjust the size of text throughout the application" 
                  />
                </p>
                <RadioGroup 
                  value={fontSize} 
                  onValueChange={setFontSize} 
                  className="grid grid-cols-2 gap-5 sm:grid-cols-4"
                >
                  {fontSizeOptions.map((option) => (
                    <div key={option.value} 
                      className={`relative group flex flex-col items-center py-5 px-3 border-2 rounded-xl cursor-pointer transition-all 
                      ${fontSize === option.value 
                        ? 'border-orange-400 bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/40 dark:to-orange-900/20 shadow-md' 
                        : 'border-muted-foreground/20 hover:border-orange-200 hover:bg-orange-50/50 dark:hover:bg-orange-950/10'}`}
                    >
                      {/* Small decorative dot */}
                      <div className={`absolute top-2 right-2 w-2 h-2 rounded-full transition-colors 
                        ${fontSize === option.value ? 'bg-orange-500' : 'bg-muted-foreground/30'}`}
                      ></div>
                      
                      {/* Subtle hover effect */}
                      <div className="absolute inset-0 bg-orange-100/80 dark:bg-orange-900/20 opacity-0 group-hover:opacity-30 rounded-xl transition-opacity -z-10"></div>
                      
                      <RadioGroupItem 
                        value={option.value} 
                        id={`font-${option.value}`} 
                        aria-label={`Set font size to ${option.label}`}
                        className="sr-only"
                      />
                      
                      <Label htmlFor={`font-${option.value}`} className="cursor-pointer text-center w-full flex flex-col items-center">
                        <div className={`flex items-center justify-center mb-3 w-14 h-14 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/60 dark:to-orange-900/30 rounded-full shadow-sm ${fontSize === option.value ? 'ring-2 ring-orange-200 dark:ring-orange-800/40' : ''}`}>
                          <span className={`${option.value === 'sm' ? 'text-base' : option.value === 'base' ? 'text-lg' : option.value === 'lg' ? 'text-xl' : 'text-2xl'} font-semibold text-orange-800 dark:text-orange-300`}>
                            Aa
                          </span>
                        </div>
                        <span className={`text-sm font-medium ${fontSize === option.value ? 'text-orange-700 dark:text-orange-400' : 'text-muted-foreground'}`}>
                          <TranslatedText 
                            textKey={`a11y.fontSize.${option.value}`} 
                            defaultText={option.label} 
                          />
                        </span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
              
              {/* Motion & Navigation */}
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/20 p-5 rounded-lg border border-orange-200/50 dark:border-orange-700/30 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 dark:bg-orange-900/50 rounded-full p-2">
                    <MousePointer className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-orange-800 dark:text-orange-300">
                    <TranslatedText textKey="a11y.motionNavigationTitle" defaultText="Motion & Navigation" />
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  <TranslatedText 
                    textKey="a11y.motionNavigationDescription" 
                    defaultText="Customize how you navigate and interact with the website" 
                  />
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Reduced Motion */}
                  <div className="bg-white dark:bg-black/20 rounded-lg p-4 border border-orange-100 dark:border-orange-800/30 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-10 -z-10"></div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-orange-100 dark:bg-orange-900/50 rounded-full p-1.5">
                          <Sparkles className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                        </div>
                        <Label htmlFor="reduced-motion" className="font-medium">
                          <TranslatedText 
                            textKey="a11y.reducedMotion" 
                            defaultText="Reduced Motion" 
                          />
                        </Label>
                      </div>
                      <Switch
                        id="reduced-motion"
                        checked={reducedMotion}
                        onCheckedChange={setReducedMotion}
                        aria-label="Toggle reduced motion"
                        className="data-[state=checked]:bg-orange-600"
                      />
                    </div>
                    <span className="text-sm text-muted-foreground block pl-8">
                      <TranslatedText 
                        textKey="a11y.reducedMotionDescription" 
                        defaultText="Minimizes animations and movement throughout the application" 
                      />
                    </span>
                  </div>
                  
                  {/* Keyboard Navigation Mode */}
                  <div className="bg-white dark:bg-black/20 rounded-lg p-4 border border-orange-100 dark:border-orange-800/30 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-10 -z-10"></div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-orange-100 dark:bg-orange-900/50 rounded-full p-1.5">
                          <Keyboard className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                        </div>
                        <Label htmlFor="keyboard-mode" className="font-medium">
                          <TranslatedText 
                            textKey="a11y.keyboardMode" 
                            defaultText="Enhanced Keyboard Navigation" 
                          />
                        </Label>
                      </div>
                      <Switch
                        id="keyboard-mode"
                        checked={keyboardMode}
                        onCheckedChange={setKeyboardMode}
                        aria-label="Toggle keyboard navigation mode"
                        className="data-[state=checked]:bg-orange-600"
                      />
                    </div>
                    <span className="text-sm text-muted-foreground block pl-8">
                      <TranslatedText 
                        textKey="a11y.keyboardModeDescription" 
                        defaultText="Improves navigation with keyboard focus indicators" 
                      />
                    </span>
                  </div>
                </div>
              </div>

              {/* Resources Section */}
              <div className="bg-white dark:bg-black/20 rounded-lg p-5 border border-orange-100 dark:border-orange-800/30 shadow-sm relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 h-40 w-40 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-20 -z-10"></div>
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-100 dark:bg-orange-900/50 rounded-full p-2">
                    <HelpCircle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-orange-800 dark:text-orange-300">
                    <TranslatedText textKey="a11y.additionalResources" defaultText="Additional Accessibility Resources" />
                  </h3>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4">
                  <TranslatedText 
                    textKey="a11y.resourcesDescription" 
                    defaultText="External resources for additional accessibility support:" 
                  />
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <a href="https://www.w3.org/WAI/fundamentals/accessibility-intro/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block p-4 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 
                              dark:from-orange-950/50 dark:to-orange-900/30 border border-orange-200 
                              dark:border-orange-800/30 shadow-sm hover:shadow-md transition-all 
                              hover:translate-y-[-2px] group"
                  >
                    <div className="bg-white dark:bg-black/30 rounded-full p-3 w-12 h-12 mb-3 flex items-center justify-center 
                                 group-hover:bg-orange-100 dark:group-hover:bg-orange-950/70 transition-colors">
                      <ExternalLink className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <h4 className="font-medium text-orange-800 dark:text-orange-300 mb-1">
                      <TranslatedText textKey="a11y.resource1" defaultText="W3C Web Accessibility Initiative" />
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      <TranslatedText textKey="a11y.resource1Description" defaultText="Learn about web accessibility standards and best practices" />
                    </p>
                  </a>
                  
                  <a href="https://www.w3.org/WAI/WCAG21/quickref/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block p-4 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 
                              dark:from-orange-950/50 dark:to-orange-900/30 border border-orange-200 
                              dark:border-orange-800/30 shadow-sm hover:shadow-md transition-all 
                              hover:translate-y-[-2px] group"
                  >
                    <div className="bg-white dark:bg-black/30 rounded-full p-3 w-12 h-12 mb-3 flex items-center justify-center 
                                group-hover:bg-orange-100 dark:group-hover:bg-orange-950/70 transition-colors">
                      <LayoutGrid className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <h4 className="font-medium text-orange-800 dark:text-orange-300 mb-1">
                      <TranslatedText textKey="a11y.resource2" defaultText="WCAG 2.1 Quick Reference" />
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      <TranslatedText textKey="a11y.resource2Description" defaultText="Accessibility guidelines and technical requirements" />
                    </p>
                  </a>
                  
                  <a href="https://www.a11yproject.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block p-4 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 
                              dark:from-orange-950/50 dark:to-orange-900/30 border border-orange-200 
                              dark:border-orange-800/30 shadow-sm hover:shadow-md transition-all 
                              hover:translate-y-[-2px] group"
                  >
                    <div className="bg-white dark:bg-black/30 rounded-full p-3 w-12 h-12 mb-3 flex items-center justify-center 
                                group-hover:bg-orange-100 dark:group-hover:bg-orange-950/70 transition-colors">
                      <Accessibility className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <h4 className="font-medium text-orange-800 dark:text-orange-300 mb-1">
                      <TranslatedText textKey="a11y.resource3" defaultText="The A11Y Project" />
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      <TranslatedText textKey="a11y.resource3Description" defaultText="Community-driven resources for accessible web design" />
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Preferences Tab */}
          <TabsContent 
            value="preferences" 
            className="p-4 mt-3 pr-2 custom-scrollbar relative"
            style={{ maxHeight: "450px", overflowY: "auto" }}
          >
            {/* Decorative pattern */}
            <div className="absolute top-5 right-2 h-40 w-40 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full opacity-20 blur-xl -z-10"></div>
            
            <div className="flex flex-col gap-8">
              {/* Notification Preferences */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20 p-5 rounded-lg border border-blue-200/50 dark:border-blue-700/30 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 dark:bg-blue-900/50 rounded-full p-2">
                    <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-blue-800 dark:text-blue-300">
                    <TranslatedText textKey="preferences.notifications" defaultText="Email Notifications" />
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  <TranslatedText 
                    textKey="preferences.notificationsDescription" 
                    defaultText="Receive email notifications for important temple updates" 
                  />
                </p>
                
                <div className="bg-white dark:bg-black/20 rounded-lg p-4 border border-blue-100 dark:border-blue-800/30 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="bg-blue-100 dark:bg-blue-900/50 rounded-full p-1.5">
                        <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <Label htmlFor="notification-preference" className="font-medium">
                        <TranslatedText textKey="preferences.emailNotifications" defaultText="Enable Email Notifications" />
                      </Label>
                    </div>
                    <Switch
                      id="notification-preference"
                      defaultChecked={true}
                      aria-label="Toggle email notifications"
                      className="data-[state=checked]:bg-blue-600"
                    />
                  </div>
                </div>
              </div>
              
              {/* Contact Information */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20 p-5 rounded-lg border border-blue-200/50 dark:border-blue-700/30 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 dark:bg-blue-900/50 rounded-full p-2">
                    <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-blue-800 dark:text-blue-300">
                    <TranslatedText textKey="preferences.contactInfo" defaultText="Contact Information" />
                  </h3>
                </div>
                
                <div className="bg-white dark:bg-black/20 rounded-lg p-5 border border-blue-100 dark:border-blue-800/30 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full opacity-10 -z-10"></div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 mb-1">
                        <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        <h4 className="font-medium text-blue-800 dark:text-blue-300">
                          <TranslatedText textKey="preferences.emailAddress" defaultText="Email Address:" />
                        </h4>
                      </div>
                      <div className="pl-6 bg-blue-50/50 dark:bg-blue-950/20 p-2 rounded border border-blue-100 dark:border-blue-900/20 text-sm">
                        <span className="text-muted-foreground">devotee@example.com</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 mb-1">
                        <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        <h4 className="font-medium text-blue-800 dark:text-blue-300">
                          <TranslatedText textKey="preferences.phoneNumber" defaultText="Phone Number:" />
                        </h4>
                      </div>
                      <div className="pl-6 bg-blue-50/50 dark:bg-blue-950/20 p-2 rounded border border-blue-100 dark:border-blue-900/20 text-sm">
                        <span className="text-muted-foreground">+1 (555) 123-4567</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-blue-300 text-blue-700 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-950/50"
                    >
                      <TranslatedText textKey="preferences.updateContactInfo" defaultText="Update Contact Information" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Privacy Tab */}
          <TabsContent
            value="privacy"
            className="p-4 mt-3 pr-2 custom-scrollbar relative"
            style={{ maxHeight: "450px", overflowY: "auto" }}
          >
            {/* Decorative pattern */}
            <div className="absolute top-5 right-2 h-40 w-40 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full opacity-20 blur-xl -z-10"></div>
            
            <div className="flex flex-col gap-8">
              {/* Privacy Settings Header */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/20 p-6 rounded-xl border border-purple-200/50 dark:border-purple-700/30 shadow-md relative overflow-hidden">
                {/* Background decorative elements */}
                <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-r from-purple-200/30 to-purple-300/30 dark:from-purple-800/10 dark:to-purple-900/10 -z-10"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-purple-100/50 to-purple-300/50 dark:from-purple-800/20 dark:to-purple-900/20 rounded-full blur-2xl -z-10"></div>
                
                <div className="relative">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-purple-300/50 dark:bg-purple-500/30 rounded-full blur-md"></div>
                      <div className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800 rounded-full p-3 shadow-md relative">
                        <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-purple-800 dark:text-purple-300">
                        <TranslatedText textKey="privacy.title" defaultText="Privacy Settings" />
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        <TranslatedText 
                          textKey="privacy.description" 
                          defaultText="Control how your personal information is used and shared" 
                        />
                      </p>
                    </div>
                  </div>
                
                  {/* Decorative divider */}
                  <div className="w-full h-0.5 mb-6 bg-gradient-to-r from-transparent via-purple-200 dark:via-purple-700/40 to-transparent"></div>
                  
                  {/* Data Sharing Section */}
                  <div className="rounded-xl bg-white/80 dark:bg-black/20 backdrop-blur-sm border-2 border-purple-100/80 dark:border-purple-800/20 p-5 mb-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-purple-100/50 dark:from-purple-900/10 dark:to-purple-950/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-purple-200/80 dark:from-purple-900/30 dark:to-purple-900/10 rounded-full opacity-20 -z-10 blur-xl translate-x-10 -translate-y-10"></div>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/60 dark:to-purple-800/60 rounded-full p-2.5 shadow-sm">
                        <User className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <h4 className="font-semibold text-lg text-purple-700 dark:text-purple-300">
                        <TranslatedText textKey="privacy.dataSharing" defaultText="Data Sharing" />
                      </h4>
                    </div>
                    
                    <div className="space-y-5">
                      {/* Option 1 */}
                      <div className="relative group/option">
                        <div className="flex items-center gap-4 p-3 rounded-lg border border-purple-100/50 dark:border-purple-900/30 bg-white dark:bg-black/30 shadow-sm group-hover/option:shadow-md transition-all">
                          <div className="shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/60 dark:to-purple-800/50 flex items-center justify-center shadow-sm">
                              <User className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="share-profile" className="text-base font-medium text-purple-800 dark:text-purple-300">
                                <TranslatedText textKey="privacy.shareProfile" defaultText="Share Profile Information" />
                              </Label>
                              <Switch
                                id="share-profile"
                                checked={privacySettings.shareProfileInfo}
                                onCheckedChange={setShareProfileInfo}
                                className="data-[state=checked]:bg-purple-600"
                              />
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              <TranslatedText textKey="privacy.shareProfileDescription" defaultText="Allow temple administrators to view your profile details" />
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Option 2 */}
                      <div className="relative group/option">
                        <div className="flex items-center gap-4 p-3 rounded-lg border border-purple-100/50 dark:border-purple-900/30 bg-white dark:bg-black/30 shadow-sm group-hover/option:shadow-md transition-all">
                          <div className="shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/60 dark:to-purple-800/50 flex items-center justify-center shadow-sm">
                              <Globe className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="include-directory" className="text-base font-medium text-purple-800 dark:text-purple-300">
                                <TranslatedText textKey="privacy.includeDirectory" defaultText="Include in Devotee Directory" />
                              </Label>
                              <Switch
                                id="include-directory"
                                checked={privacySettings.includeInDirectory}
                                onCheckedChange={setIncludeInDirectory}
                                className="data-[state=checked]:bg-purple-600"
                              />
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              <TranslatedText textKey="privacy.includeDirectoryDescription" defaultText="Make your profile visible in the temple devotee directory" />
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Option 3 */}
                      <div className="relative group/option">
                        <div className="flex items-center gap-4 p-3 rounded-lg border border-purple-100/50 dark:border-purple-900/30 bg-white dark:bg-black/30 shadow-sm group-hover/option:shadow-md transition-all">
                          <div className="shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/60 dark:to-purple-800/50 flex items-center justify-center shadow-sm">
                              <Lock className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="anonymous-donations" className="text-base font-medium text-purple-800 dark:text-purple-300">
                                <TranslatedText textKey="privacy.anonymousDonations" defaultText="Anonymous Donations" />
                              </Label>
                              <Switch
                                id="anonymous-donations"
                                checked={privacySettings.anonymousDonations}
                                onCheckedChange={setAnonymousDonations}
                                className="data-[state=checked]:bg-purple-600"
                              />
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              <TranslatedText textKey="privacy.anonymousDonationsDescription" defaultText="Keep your donations private and anonymous" />
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Cookies & Tracking */}
                  <div className="rounded-xl bg-white/80 dark:bg-black/20 backdrop-blur-sm border-2 border-purple-100/80 dark:border-purple-800/20 p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-purple-100/50 dark:from-purple-900/10 dark:to-purple-950/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-purple-200/80 dark:from-purple-900/30 dark:to-purple-900/10 rounded-full opacity-20 -z-10 blur-xl translate-x-10 -translate-y-10"></div>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/60 dark:to-purple-800/60 rounded-full p-2.5 shadow-sm">
                        <Cookie className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <h4 className="font-semibold text-lg text-purple-700 dark:text-purple-300">
                        <TranslatedText textKey="privacy.cookiesTracking" defaultText="Cookies & Tracking" />
                      </h4>
                    </div>
                    
                    <div className="space-y-5">
                      {/* Cookie Option 1 */}
                      <div className="relative group/option">
                        <div className="flex items-center gap-4 p-3 rounded-lg border border-purple-100/50 dark:border-purple-900/30 bg-white dark:bg-black/30 shadow-sm group-hover/option:shadow-md transition-all">
                          <div className="shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/60 dark:to-purple-800/50 flex items-center justify-center shadow-sm">
                              <Cookie className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="analytics-cookies" className="text-base font-medium text-purple-800 dark:text-purple-300">
                                <TranslatedText textKey="privacy.analyticsCookies" defaultText="Allow Analytics Cookies" />
                              </Label>
                              <Switch
                                id="analytics-cookies"
                                checked={privacySettings.analyticsCookies}
                                onCheckedChange={setAnalyticsCookies}
                                className="data-[state=checked]:bg-purple-600"
                              />
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              <TranslatedText textKey="privacy.analyticsCookiesDescription" defaultText="Help improve our website by allowing anonymous usage data collection" />
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Cookie Option 2 */}
                      <div className="relative group/option">
                        <div className="flex items-center gap-4 p-3 rounded-lg border border-purple-100/50 dark:border-purple-900/30 bg-white dark:bg-black/30 shadow-sm group-hover/option:shadow-md transition-all">
                          <div className="shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/60 dark:to-purple-800/50 flex items-center justify-center shadow-sm">
                              <Save className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="remember-preferences" className="text-base font-medium text-purple-800 dark:text-purple-300">
                                <TranslatedText textKey="privacy.rememberPreferences" defaultText="Remember Preferences" />
                              </Label>
                              <Switch
                                id="remember-preferences"
                                checked={privacySettings.rememberPreferences}
                                onCheckedChange={setRememberPreferences}
                                className="data-[state=checked]:bg-purple-600"
                              />
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              <TranslatedText textKey="privacy.rememberPreferencesDescription" defaultText="Store your preferences to improve your experience on future visits" />
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Data Management */}
              <div className="bg-white dark:bg-black/20 rounded-lg p-5 border border-purple-100 dark:border-purple-800/30 shadow-sm relative overflow-hidden">
                <div className="absolute -top-10 -right-10 h-32 w-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full opacity-10 -z-10"></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-purple-100 dark:bg-purple-900/50 rounded-full p-2">
                    <Database className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-purple-800 dark:text-purple-300">
                    <TranslatedText textKey="privacy.dataManagement" defaultText="Data Management" />
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/50 dark:to-purple-900/30 p-4 rounded-lg border border-purple-200 dark:border-purple-800/30 shadow-sm">
                    <div className="flex flex-col items-center text-center p-3">
                      <div className="bg-white dark:bg-black/30 rounded-full p-3 w-14 h-14 mb-3 flex items-center justify-center">
                        <Download className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <h4 className="font-medium text-purple-800 dark:text-purple-300 mb-2">
                        <TranslatedText textKey="privacy.exportData" defaultText="Export Your Data" />
                      </h4>
                      <p className="text-xs text-muted-foreground mb-4">
                        <TranslatedText textKey="privacy.exportDescription" defaultText="Download a copy of your privacy settings as a JSON file" />
                      </p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-purple-300 text-purple-700 hover:bg-purple-50 dark:border-purple-800 dark:text-purple-400 dark:hover:bg-purple-950/50"
                        onClick={() => {
                          const settingsJSON = exportSettings();
                          const dataBlob = new Blob([settingsJSON], { type: 'application/json' });
                          const url = URL.createObjectURL(dataBlob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'privacy-settings.json';
                          document.body.appendChild(a);
                          a.click();
                          document.body.removeChild(a);
                          URL.revokeObjectURL(url);
                          
                          toast({
                            title: "Settings Exported",
                            description: "Your privacy settings have been downloaded as a JSON file.",
                            variant: "default",
                          });
                        }}
                      >
                        <TranslatedText textKey="privacy.exportButton" defaultText="Export Settings" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/50 dark:to-purple-900/30 p-4 rounded-lg border border-purple-200 dark:border-purple-800/30 shadow-sm">
                    <div className="flex flex-col items-center text-center p-3">
                      <div className="bg-white dark:bg-black/30 rounded-full p-3 w-14 h-14 mb-3 flex items-center justify-center">
                        <Upload className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <h4 className="font-medium text-purple-800 dark:text-purple-300 mb-2">
                        <TranslatedText textKey="privacy.importData" defaultText="Import Settings" />
                      </h4>
                      <p className="text-xs text-muted-foreground mb-4">
                        <TranslatedText textKey="privacy.importDescription" defaultText="Restore previously exported privacy settings" />
                      </p>
                      <label htmlFor="import-settings" className="w-full">
                        <input
                          type="file"
                          id="import-settings"
                          accept=".json"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                try {
                                  const result = event.target?.result;
                                  if (typeof result === 'string') {
                                    const success = importSettings(result);
                                    if (success) {
                                      toast({
                                        title: "Settings Imported",
                                        description: "Your privacy settings have been successfully imported.",
                                        variant: "default",
                                      });
                                    } else {
                                      toast({
                                        title: "Import Failed",
                                        description: "The file format is not compatible with privacy settings.",
                                        variant: "destructive",
                                      });
                                    }
                                  }
                                } catch (error) {
                                  toast({
                                    title: "Import Error",
                                    description: "An error occurred while importing settings.",
                                    variant: "destructive",
                                  });
                                }
                              };
                              reader.readAsText(file);
                            }
                          }}
                        />
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-purple-300 text-purple-700 hover:bg-purple-50 dark:border-purple-800 dark:text-purple-400 dark:hover:bg-purple-950/50 w-full"
                          type="button"
                          onClick={() => document.getElementById('import-settings')?.click()}
                        >
                          <TranslatedText textKey="privacy.importButton" defaultText="Import Settings" />
                        </Button>
                      </label>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-center">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-950/30"
                    onClick={() => {
                      resetToDefaults();
                      toast({
                        title: "Settings Reset",
                        description: "Your privacy settings have been reset to defaults.",
                        variant: "default",
                      });
                    }}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    <TranslatedText textKey="privacy.resetButton" defaultText="Reset to Defaults" />
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
        <DialogFooter className="mt-6 relative">
          {/* Temple-themed decorative element */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-36 h-12 pointer-events-none opacity-10 dark:opacity-5">
            <svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
              <path d="M60,0 L80,20 L100,10 L120,20 L120,40 L0,40 L0,20 L20,10 L40,20 L60,0 Z" />
              <rect x="50" y="20" width="20" height="20" />
              <path d="M30,25 L30,40 M50,25 L50,40 M70,25 L70,40 M90,25 L90,40" strokeWidth="2" stroke="currentColor" fill="none" />
            </svg>
          </div>
          
          <div className="w-full flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={() => setOpen(false)}
              className="relative group overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 opacity-0 group-hover:opacity-70 transition-opacity"></span>
              <span className="relative">
                <TranslatedText textKey="close" defaultText="Close" />
              </span>
            </Button>
            
            <div className="flex items-center gap-2 bg-gradient-to-r from-muted/20 via-muted/40 to-muted/20 px-3 py-1.5 rounded-full">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <div className="text-xs text-muted-foreground">
                <TranslatedText 
                  textKey="settings.autoSave" 
                  defaultText="All changes are automatically saved" 
                />
              </div>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}