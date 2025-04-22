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
        <Button variant="ghost" size="sm" className="relative">
          <div className="absolute -top-1 -right-1 bg-orange-500 w-2 h-2 rounded-full animate-pulse"></div>
          <Settings className="h-5 w-5" />
          <span className="sr-only">Settings</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[600px] h-auto overflow-hidden relative border-orange-300/40 dark:border-orange-700/40">
        {/* Header */}
        <DialogHeader className="pb-4 relative">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/50 rounded-full">
              <Settings className="h-5 w-5 text-orange-600 dark:text-orange-400" /> 
            </div>
            <span>
              <TranslatedText textKey="settings.title" defaultText="Settings & Accessibility" />
            </span>
          </DialogTitle>
          <DialogDescription className="mt-2">
            <TranslatedText 
              textKey="settings.description" 
              defaultText="Customize your experience and accessibility preferences" 
            />
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="accessibility" className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="accessibility" className="flex items-center gap-2">
              <Accessibility className="h-4 w-4 text-orange-600" />
              <TranslatedText textKey="settings.accessibility" defaultText="Accessibility" />
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <User className="h-4 w-4 text-blue-600" />
              <TranslatedText textKey="settings.preferences" defaultText="Preferences" />
            </TabsTrigger>
            <TabsTrigger value="privacy" className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-purple-600" />
              <TranslatedText textKey="settings.privacy" defaultText="Privacy" />
            </TabsTrigger>
          </TabsList>
          
          {/* Accessibility Tab */}
          <TabsContent 
            value="accessibility" 
            className="p-4 mt-2 pr-2 custom-scrollbar"
            tabIndex={0}
            style={{ maxHeight: "400px", overflowY: "auto" }}
          >
            <div className="flex flex-col gap-6">
              {/* Accessibility Features */}
              <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-lg border border-orange-200/50 dark:border-orange-700/30">
                <div className="flex items-center gap-2 mb-3">
                  <Accessibility className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  <h3 className="font-semibold text-lg">
                    <TranslatedText textKey="a11y.featuresTitle" defaultText="Accessibility Features" />
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {/* High Contrast Mode */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Monitor className="h-4 w-4 text-orange-600 dark:text-orange-400" />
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
                  
                  {/* Screen Reader Optimization */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <ScreenShare className="h-4 w-4 text-orange-600 dark:text-orange-400" />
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
                </div>
              </div>
              
              {/* Font Size Section */}
              <div className="bg-white dark:bg-black/20 p-4 rounded-lg border border-orange-100 dark:border-orange-800/30">
                <div className="flex items-center gap-2 mb-3">
                  <Type className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  <h3 className="font-semibold text-lg">
                    <TranslatedText textKey="a11y.fontSize" defaultText="Font Size" />
                  </h3>
                </div>
                
                {/* Simple font size buttons */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {fontSizeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFontSize(option.value)}
                      className={`flex items-center py-2 px-3 rounded-lg ${
                        fontSize === option.value
                          ? "bg-orange-100 dark:bg-orange-800/30 border border-orange-300"
                          : "bg-muted hover:bg-orange-50 dark:hover:bg-orange-900/20"
                      }`}
                    >
                      <span className={`${
                        option.value === "sm" ? "text-sm" : 
                        option.value === "base" ? "text-base" : 
                        option.value === "lg" ? "text-lg" : "text-xl"
                      }`}>
                        Aa
                      </span>
                      <span className="ml-2 text-xs text-muted-foreground">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Motion & Navigation */}
              <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-lg border border-orange-200/50 dark:border-orange-700/30">
                <div className="flex items-center gap-2 mb-3">
                  <MousePointer className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  <h3 className="font-semibold text-lg">
                    <TranslatedText textKey="a11y.motionNavigationTitle" defaultText="Motion & Navigation" />
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {/* Reduced Motion */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-orange-600 dark:text-orange-400" />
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
                  
                  {/* Keyboard Navigation Mode */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Keyboard className="h-4 w-4 text-orange-600 dark:text-orange-400" />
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
                </div>
              </div>
            </div>
          </TabsContent>
          
          {/* Preferences Tab */}
          <TabsContent 
            value="preferences" 
            className="p-4 mt-2 pr-2 custom-scrollbar"
            style={{ maxHeight: "400px", overflowY: "auto" }}
          >
            <div className="flex flex-col gap-6">
              {/* Notification Preferences */}
              <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200/50 dark:border-blue-700/30">
                <div className="flex items-center gap-2 mb-3">
                  <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-semibold text-lg">
                    <TranslatedText textKey="preferences.notifications" defaultText="Email Notifications" />
                  </h3>
                </div>
                
                <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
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
              
              {/* Contact Information */}
              <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200/50 dark:border-blue-700/30">
                <div className="flex items-center gap-2 mb-3">
                  <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-semibold text-lg">
                    <TranslatedText textKey="preferences.contactInfo" defaultText="Contact Information" />
                  </h3>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="font-medium">
                        <TranslatedText textKey="preferences.emailAddress" defaultText="Email Address:" />
                      </span>
                    </div>
                    <div className="pl-6 bg-blue-50/50 dark:bg-blue-950/20 p-2 rounded border border-blue-100 dark:border-blue-900/20 text-sm">
                      <span className="text-muted-foreground">devotee@example.com</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="font-medium">
                        <TranslatedText textKey="preferences.phoneNumber" defaultText="Phone Number:" />
                      </span>
                    </div>
                    <div className="pl-6 bg-blue-50/50 dark:bg-blue-950/20 p-2 rounded border border-blue-100 dark:border-blue-900/20 text-sm">
                      <span className="text-muted-foreground">+1 (555) 123-4567</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 text-center">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-blue-300 text-blue-700 hover:bg-blue-50 dark:border-blue-800 dark:text-blue-400"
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
            className="p-4 mt-2 pr-2 custom-scrollbar"
            style={{ maxHeight: "400px", overflowY: "auto" }}
          >
            <div className="flex flex-col gap-6">
              {/* Data Sharing Section */}
              <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded-lg border border-purple-200/50 dark:border-purple-700/30">
                <div className="flex items-center gap-2 mb-3">
                  <User className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <h3 className="font-semibold text-lg">
                    <TranslatedText textKey="privacy.dataSharing" defaultText="Data Sharing" />
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {/* Share Profile Information */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        <User className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        <TranslatedText textKey="privacy.shareProfile" defaultText="Share Profile Information" />
                      </div>
                      <p className="text-xs text-muted-foreground ml-6 mt-1">
                        <TranslatedText textKey="privacy.shareProfileDescription" defaultText="Allow temple administrators to view your profile details" />
                      </p>
                    </div>
                    <Switch
                      id="share-profile"
                      checked={privacySettings.shareProfileInfo}
                      onCheckedChange={setShareProfileInfo}
                      className="data-[state=checked]:bg-purple-600"
                    />
                  </div>
                  
                  {/* Include in Directory */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        <Globe className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        <TranslatedText textKey="privacy.includeDirectory" defaultText="Include in Devotee Directory" />
                      </div>
                      <p className="text-xs text-muted-foreground ml-6 mt-1">
                        <TranslatedText textKey="privacy.includeDirectoryDescription" defaultText="Make your profile visible in the temple devotee directory" />
                      </p>
                    </div>
                    <Switch
                      id="include-directory"
                      checked={privacySettings.includeInDirectory}
                      onCheckedChange={setIncludeInDirectory}
                      className="data-[state=checked]:bg-purple-600"
                    />
                  </div>
                  
                  {/* Anonymous Donations */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        <Lock className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        <TranslatedText textKey="privacy.anonymousDonations" defaultText="Anonymous Donations" />
                      </div>
                      <p className="text-xs text-muted-foreground ml-6 mt-1">
                        <TranslatedText textKey="privacy.anonymousDonationsDescription" defaultText="Keep your donations private and anonymous" />
                      </p>
                    </div>
                    <Switch
                      id="anonymous-donations"
                      checked={privacySettings.anonymousDonations}
                      onCheckedChange={setAnonymousDonations}
                      className="data-[state=checked]:bg-purple-600"
                    />
                  </div>
                </div>
              </div>
              
              {/* Cookies & Tracking */}
              <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded-lg border border-purple-200/50 dark:border-purple-700/30">
                <div className="flex items-center gap-2 mb-3">
                  <Cookie className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <h3 className="font-semibold text-lg">
                    <TranslatedText textKey="privacy.cookiesTracking" defaultText="Cookies & Tracking" />
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {/* Analytics Cookies */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        <Cookie className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        <TranslatedText textKey="privacy.analyticsCookies" defaultText="Allow Analytics Cookies" />
                      </div>
                      <p className="text-xs text-muted-foreground ml-6 mt-1">
                        <TranslatedText textKey="privacy.analyticsCookiesDescription" defaultText="Help improve our website by allowing anonymous usage data collection" />
                      </p>
                    </div>
                    <Switch
                      id="analytics-cookies"
                      checked={privacySettings.analyticsCookies}
                      onCheckedChange={setAnalyticsCookies}
                      className="data-[state=checked]:bg-purple-600"
                    />
                  </div>
                  
                  {/* Remember Preferences */}
                  <div className="flex items-center justify-between p-2 bg-white dark:bg-black/20 rounded-lg">
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        <Save className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        <TranslatedText textKey="privacy.rememberPreferences" defaultText="Remember Preferences" />
                      </div>
                      <p className="text-xs text-muted-foreground ml-6 mt-1">
                        <TranslatedText textKey="privacy.rememberPreferencesDescription" defaultText="Store your preferences to improve your experience on future visits" />
                      </p>
                    </div>
                    <Switch
                      id="remember-preferences"
                      checked={privacySettings.rememberPreferences}
                      onCheckedChange={setRememberPreferences}
                      className="data-[state=checked]:bg-purple-600"
                    />
                  </div>
                </div>
              </div>
              
              {/* Data Management */}
              <div className="bg-white dark:bg-black/20 p-4 rounded-lg border border-purple-100 dark:border-purple-800/30">
                <div className="flex items-center gap-2 mb-3">
                  <Database className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <h3 className="font-semibold text-lg">
                    <TranslatedText textKey="privacy.dataManagement" defaultText="Data Management" />
                  </h3>
                </div>
                
                <div className="flex gap-4 mt-2 flex-wrap">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-purple-300 text-purple-700 dark:border-purple-800 dark:text-purple-400"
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
                    <Download className="h-4 w-4 mr-2" />
                    <TranslatedText textKey="privacy.exportButton" defaultText="Export Settings" />
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-red-300 text-red-600 dark:border-red-800 dark:text-red-400"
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
        
        <DialogFooter className="mt-4 flex items-center justify-between">
          <Button variant="outline" onClick={() => setOpen(false)}>
            <TranslatedText textKey="close" defaultText="Close" />
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            <div className="text-xs text-muted-foreground">
              <TranslatedText 
                textKey="settings.autoSave" 
                defaultText="All changes are automatically saved" 
              />
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}