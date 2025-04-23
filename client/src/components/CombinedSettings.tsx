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
        <Button
          variant="ghost"
          size="sm"
          className="relative group overflow-hidden"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen(true);
          }}
        >
          <div className="absolute -top-1 -right-1 bg-orange-500 w-2 h-2 rounded-full animate-pulse"></div>
          <Settings className="h-5 w-5 group-hover:text-orange-600 transition-colors" />
          <span className="sr-only">Settings</span>
        </Button>
      </DialogTrigger>
      
      <DialogContent className="w-full max-w-md sm:max-w-lg md:max-w-xl overflow-hidden border-orange-300/40 dark:border-orange-700/40 bg-gradient-to-b from-amber-50 to-white dark:from-orange-950/40 dark:to-black/70">
        {/* Decorative temple patterns */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <svg
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
          >
            <pattern
              id="templePattern"
              patternUnits="userSpaceOnUse"
              width="60"
              height="60"
              patternTransform="rotate(45)"
            >
              <path
                d="M 0 15 L 15 0 L 30 15 L 15 30 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle cx="30" cy="30" r="3" fill="currentColor" />
            </pattern>
            <rect
              width="100%"
              height="100%"
              fill="url(#templePattern)"
            />
          </svg>
        </div>

        {/* Golden ornamental header decorations */}
        <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-200/30 via-orange-300/40 to-amber-200/30 dark:from-orange-700/20 dark:via-amber-600/30 dark:to-orange-700/20"></div>
          <svg
            width="100%"
            height="12"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            className="absolute bottom-0 opacity-50 text-amber-600/80 dark:text-amber-500/50"
          >
            <path
              d="M0,0 L10,5 L20,0 L30,5 L40,0 L50,5 L60,0 L70,5 L80,0 L90,5 L100,0 L100,10 L0,10 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Header with ornamental design */}
        <DialogHeader className="pb-4 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300"></div>
          <DialogTitle className="flex items-center gap-2 sm:gap-3 text-lg sm:text-xl pt-4">
            <div className="p-2 sm:p-2.5 bg-gradient-to-br from-amber-100 to-orange-200 dark:from-amber-800/50 dark:to-orange-700/40 rounded-full shadow-md">
              <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-orange-700 dark:text-orange-300" /> 
            </div>
            <span className="text-orange-800 dark:text-orange-200 font-serif tracking-wide">
              <TranslatedText textKey="settings.title" defaultText="Devotee Settings" />
            </span>
          </DialogTitle>
          <DialogDescription className="mt-2 sm:mt-3 text-sm opacity-80 text-orange-700 dark:text-orange-300 font-medium">
            <TranslatedText 
              textKey="settings.description" 
              defaultText="Customize your temple experience" 
            />
          </DialogDescription>
          
          {/* Decorative horizontal rule */}
          <div className="mt-3 sm:mt-4 relative h-1 sm:h-1.5 overflow-hidden rounded-full">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-200 via-amber-300 to-orange-200 dark:from-orange-800/40 dark:via-amber-700/50 dark:to-orange-800/40 animate-shimmer"></div>
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="3" className="text-white">
                <pattern id="dotPattern" x="0" y="0" width="6" height="3" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1" fill="currentColor" />
                </pattern>
                <rect width="100%" height="3" fill="url(#dotPattern)" />
              </svg>
            </div>
          </div>
        </DialogHeader>
        
        <Tabs defaultValue="accessibility" className="flex-1 flex flex-col overflow-hidden mt-2 sm:mt-3">
          <TabsList className="grid grid-cols-3 w-full bg-gradient-to-r from-amber-50 via-amber-100 to-amber-50 dark:from-orange-950/20 dark:via-amber-900/30 dark:to-orange-950/20 p-1 rounded-lg border border-amber-200/80 dark:border-amber-700/30">
            <TabsTrigger 
              value="accessibility" 
              className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-amber-100 data-[state=active]:to-orange-100 data-[state=active]:dark:from-amber-900/40 data-[state=active]:dark:to-orange-900/30 data-[state=active]:text-orange-800 data-[state=active]:dark:text-orange-200 data-[state=active]:shadow data-[state=active]:border data-[state=active]:border-amber-200/70 data-[state=active]:dark:border-amber-800/30 relative overflow-hidden group rounded-md transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-amber-200/20 to-transparent dark:from-amber-800/20 opacity-0 group-data-[state=active]:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-1 sm:gap-2 relative z-10 text-xs sm:text-sm">
                <Accessibility className="h-3 w-3 sm:h-4 sm:w-4 text-orange-600 dark:text-orange-400" />
                <TranslatedText textKey="settings.accessibility" defaultText="Accessibility" />
              </div>
            </TabsTrigger>
            <TabsTrigger 
              value="preferences" 
              className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-50 data-[state=active]:to-blue-100 data-[state=active]:dark:from-blue-900/40 data-[state=active]:dark:to-blue-900/30 data-[state=active]:text-blue-800 data-[state=active]:dark:text-blue-200 data-[state=active]:shadow data-[state=active]:border data-[state=active]:border-blue-200/70 data-[state=active]:dark:border-blue-800/30 relative overflow-hidden group rounded-md transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-blue-200/20 to-transparent dark:from-blue-800/20 opacity-0 group-data-[state=active]:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-1 sm:gap-2 relative z-10 text-xs sm:text-sm">
                <User className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 dark:text-blue-400" />
                <TranslatedText textKey="settings.preferences" defaultText="Preferences" />
              </div>
            </TabsTrigger>
            <TabsTrigger 
              value="privacy" 
              className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-50 data-[state=active]:to-purple-100 data-[state=active]:dark:from-purple-900/40 data-[state=active]:dark:to-purple-900/30 data-[state=active]:text-purple-800 data-[state=active]:dark:text-purple-200 data-[state=active]:shadow data-[state=active]:border data-[state=active]:border-purple-200/70 data-[state=active]:dark:border-purple-800/30 relative overflow-hidden group rounded-md transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-purple-200/20 to-transparent dark:from-purple-800/20 opacity-0 group-data-[state=active]:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-1 sm:gap-2 relative z-10 text-xs sm:text-sm">
                <Shield className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600 dark:text-purple-400" />
                <TranslatedText textKey="settings.privacy" defaultText="Privacy" />
              </div>
            </TabsTrigger>
          </TabsList>
          
          {/* Accessibility Tab */}
          <TabsContent 
            value="accessibility" 
            className="p-3 sm:p-4 my-2 overflow-auto custom-scrollbar rounded-lg bg-gradient-to-b from-amber-50/80 to-orange-50/70 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200/40 dark:border-amber-800/30 shadow-inner"
            tabIndex={0}
            style={{ maxHeight: "65vh" }}
          >
            <div className="flex flex-col gap-4 sm:gap-6">
              {/* Accessibility Features */}
              <div className="relative group">
                {/* Decorative temple spire */}
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-5 h-5 sm:w-6 sm:h-6 -mt-2 sm:-mt-3 pointer-events-none opacity-20">
                  <svg viewBox="0 0 24 24" fill="none" className="text-orange-900 dark:text-orange-300">
                    <path d="M12 2L4 9h16L12 2z" fill="currentColor" />
                    <rect x="5" y="9" width="14" height="3" fill="currentColor" />
                    <rect x="7" y="12" width="10" height="10" fill="currentColor" />
                  </svg>
                </div>
                
                <div className="bg-gradient-to-br from-amber-100/80 to-orange-50/90 dark:from-amber-900/30 dark:to-orange-950/40 p-3 sm:p-4 rounded-lg border border-amber-200/50 dark:border-amber-700/30 shadow-md relative overflow-hidden">
                  {/* Decorative corner flourish */}
                  <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 overflow-hidden opacity-10 pointer-events-none">
                    <svg viewBox="0 0 100 100" className="text-orange-900 dark:text-orange-300">
                      <path d="M0,0 Q50,0 100,50 Q100,100 50,100 Q0,100 0,50 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M30,30 Q50,30 70,50 Q70,70 50,70 Q30,70 30,50 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                  
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className="p-1.5 sm:p-2 bg-gradient-to-br from-amber-200 to-orange-200 dark:from-amber-800/60 dark:to-orange-800/50 rounded-full shadow-md">
                      <Accessibility className="h-4 w-4 sm:h-5 sm:w-5 text-orange-800 dark:text-orange-200" />
                    </div>
                    <h3 className="font-serif text-base sm:text-lg text-orange-800 dark:text-orange-200">
                      <TranslatedText textKey="a11y.featuresTitle" defaultText="Accessibility Features" />
                    </h3>
                  </div>
                  
                  <div className="space-y-3">
                    {/* High Contrast Mode */}
                    <div className="bg-white/80 dark:bg-black/20 rounded-lg p-2 sm:p-3 border border-amber-200/50 dark:border-amber-700/30 flex items-center justify-between hover:border-amber-300 dark:hover:border-amber-600/50 transition-colors">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="p-1 sm:p-1.5 bg-amber-100 dark:bg-amber-900/50 rounded-full">
                          <Monitor className="h-3 w-3 sm:h-4 sm:w-4 text-orange-700 dark:text-orange-300" />
                        </div>
                        <Label htmlFor="high-contrast" className="text-sm sm:text-base font-medium text-orange-800 dark:text-orange-200">
                          <TranslatedText textKey="a11y.highContrast" defaultText="High Contrast Mode" />
                        </Label>
                      </div>
                      <Switch
                        id="high-contrast"
                        checked={highContrast}
                        onCheckedChange={setHighContrast}
                        aria-label="Toggle high contrast mode"
                        className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-amber-500 data-[state=checked]:to-orange-500"
                      />
                    </div>
                    
                    {/* Screen Reader Optimization */}
                    <div className="bg-white/80 dark:bg-black/20 rounded-lg p-2 sm:p-3 border border-amber-200/50 dark:border-amber-700/30 flex items-center justify-between hover:border-amber-300 dark:hover:border-amber-600/50 transition-colors">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="p-1 sm:p-1.5 bg-amber-100 dark:bg-amber-900/50 rounded-full">
                          <ScreenShare className="h-3 w-3 sm:h-4 sm:w-4 text-orange-700 dark:text-orange-300" />
                        </div>
                        <Label htmlFor="screen-reader" className="text-sm sm:text-base font-medium text-orange-800 dark:text-orange-200">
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
                        className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-amber-500 data-[state=checked]:to-orange-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Font Size Section */}
              <div className="bg-gradient-to-br from-white/90 to-amber-50/90 dark:from-amber-950/50 dark:to-orange-950/30 p-3 sm:p-4 rounded-lg border border-amber-200/50 dark:border-amber-700/30 shadow-md relative overflow-hidden">
                {/* Decorative background pattern */}
                <div className="absolute inset-0 opacity-5 pointer-events-none">
                  <svg width="100%" height="100%">
                    <pattern id="fontSizePattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                      <text x="10" y="20" fill="currentColor" fontSize="16px">अ</text>
                      <text x="25" y="30" fill="currentColor" fontSize="10px">अ</text>
                    </pattern>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#fontSizePattern)" />
                  </svg>
                </div>
                
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="p-1.5 sm:p-2 bg-gradient-to-br from-amber-200 to-orange-200 dark:from-amber-800/60 dark:to-orange-800/50 rounded-full shadow-md">
                    <Type className="h-4 w-4 sm:h-5 sm:w-5 text-orange-800 dark:text-orange-200" />
                  </div>
                  <h3 className="font-serif text-base sm:text-lg text-orange-800 dark:text-orange-200">
                    <TranslatedText textKey="a11y.fontSize" defaultText="Font Size" />
                  </h3>
                </div>
                
                {/* Font size buttons - Grid responsive layout for all screen sizes */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
                  {fontSizeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFontSize(option.value)}
                      className={`relative flex flex-col items-center justify-center p-2 sm:p-3 h-[70px] sm:h-[90px] rounded-lg transition-all group overflow-hidden 
                        ${fontSize === option.value
                          ? "bg-gradient-to-b from-amber-200/90 to-orange-100/80 dark:from-amber-800/40 dark:to-orange-900/30 shadow-md border border-amber-300/70 dark:border-amber-700/50"
                          : "bg-white/80 dark:bg-black/20 border border-amber-200/40 dark:border-amber-800/30 hover:border-amber-300 dark:hover:border-amber-700"
                        }`}
                    >
                      {/* Selected indicator dot */}
                      {fontSize === option.value && (
                        <div className="absolute top-1.5 right-1.5 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-orange-500 animate-pulse"></div>
                      )}
                      
                      {/* Hover glow effect */}
                      <div className="absolute inset-0 bg-amber-200/50 dark:bg-amber-700/30 opacity-0 group-hover:opacity-30 transition-opacity rounded-lg"></div>
                      
                      <div 
                        className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full mb-1 sm:mb-2
                          ${fontSize === option.value 
                            ? "bg-gradient-to-br from-amber-100 to-orange-200/80 dark:from-amber-900/60 dark:to-orange-800/50 shadow-sm"
                            : "bg-amber-50 dark:bg-amber-900/30"
                          }`}
                      >
                        <span 
                          className={`
                            ${option.value === "sm" ? "text-xs sm:text-sm" : 
                              option.value === "base" ? "text-sm sm:text-base" : 
                              option.value === "lg" ? "text-base sm:text-lg" : "text-lg sm:text-xl"
                            } font-semibold text-orange-800 dark:text-orange-300`}
                        >
                          अ
                        </span>
                      </div>
                      <span className="text-xs text-orange-700 dark:text-orange-300">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Motion & Navigation */}
              <div className="bg-gradient-to-br from-amber-100/80 to-orange-50/90 dark:from-amber-900/30 dark:to-orange-950/40 p-3 sm:p-4 rounded-lg border border-amber-200/50 dark:border-amber-700/30 shadow-md relative overflow-hidden">
                {/* Decorative corner flourish */}
                <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 overflow-hidden opacity-10 pointer-events-none">
                  <svg viewBox="0 0 100 100" className="text-orange-900 dark:text-orange-300">
                    <path d="M0,0 Q50,0 100,50 Q100,100 50,100 Q0,100 0,50 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                    <path d="M30,30 Q50,30 70,50 Q70,70 50,70 Q30,70 30,50 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="p-1.5 sm:p-2 bg-gradient-to-br from-amber-200 to-orange-200 dark:from-amber-800/60 dark:to-orange-800/50 rounded-full shadow-md">
                    <MousePointer className="h-4 w-4 sm:h-5 sm:w-5 text-orange-800 dark:text-orange-200" />
                  </div>
                  <h3 className="font-serif text-base sm:text-lg text-orange-800 dark:text-orange-200">
                    <TranslatedText textKey="a11y.motionNavigationTitle" defaultText="Motion & Navigation" />
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Reduced Motion */}
                  <div className="bg-white/80 dark:bg-black/20 rounded-lg p-3 border border-amber-200/50 dark:border-amber-700/30 hover:border-amber-300 dark:hover:border-amber-600/50 transition-colors">
                    <div className="flex items-center justify-between mb-1 sm:mb-2">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="p-1 sm:p-1.5 bg-amber-100 dark:bg-amber-900/50 rounded-full">
                          <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-orange-700 dark:text-orange-300" />
                        </div>
                        <Label htmlFor="reduced-motion" className="text-sm sm:text-base font-medium text-orange-800 dark:text-orange-200">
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
                        className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-amber-500 data-[state=checked]:to-orange-500"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground block pl-7 sm:pl-9">
                      <TranslatedText 
                        textKey="a11y.reducedMotionDescription" 
                        defaultText="Minimizes animations" 
                      />
                    </span>
                  </div>
                  
                  {/* Keyboard Navigation Mode */}
                  <div className="bg-white/80 dark:bg-black/20 rounded-lg p-3 border border-amber-200/50 dark:border-amber-700/30 hover:border-amber-300 dark:hover:border-amber-600/50 transition-colors">
                    <div className="flex items-center justify-between mb-1 sm:mb-2">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="p-1 sm:p-1.5 bg-amber-100 dark:bg-amber-900/50 rounded-full">
                          <Keyboard className="h-3 w-3 sm:h-4 sm:w-4 text-orange-700 dark:text-orange-300" />
                        </div>
                        <Label htmlFor="keyboard-mode" className="text-sm sm:text-base font-medium text-orange-800 dark:text-orange-200">
                          <TranslatedText 
                            textKey="a11y.keyboardMode" 
                            defaultText="Keyboard Nav" 
                          />
                        </Label>
                      </div>
                      <Switch
                        id="keyboard-mode"
                        checked={keyboardMode}
                        onCheckedChange={setKeyboardMode}
                        aria-label="Toggle keyboard navigation mode"
                        className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-amber-500 data-[state=checked]:to-orange-500"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground block pl-7 sm:pl-9">
                      <TranslatedText 
                        textKey="a11y.keyboardModeDescription" 
                        defaultText="Improves focus indicators" 
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Other Tab Content */}
          {/* Privacy Tab would go here */}
          {/* Preferences Tab would go here */}
          
        </Tabs>
        
        {/* Footer with ornamental design */}
        <DialogFooter className="mt-3 sm:mt-4 pt-3 sm:pt-4 flex items-center justify-between border-t border-amber-200/30 dark:border-amber-800/30 relative">
          {/* Decorative footer pattern */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300"></div>
          
          <Button 
            variant="outline" 
            onClick={() => setOpen(false)}
            className="text-xs sm:text-sm px-2.5 sm:px-3 py-1 sm:py-1.5 h-auto bg-gradient-to-b from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 dark:from-amber-950/40 dark:to-orange-950/30 dark:hover:from-amber-900/50 dark:hover:to-orange-900/40 border-amber-200 dark:border-amber-700 text-orange-800 dark:text-orange-200"
          >
            <TranslatedText textKey="close" defaultText="Close" />
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            <div className="text-[10px] sm:text-xs text-orange-700/80 dark:text-orange-300/80 italic">
              <TranslatedText 
                textKey="settings.autoSave" 
                defaultText="Changes saved automatically" 
              />
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}