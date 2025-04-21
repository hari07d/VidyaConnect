import { useState } from "react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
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
  Glasses, 
  ScreenShare, 
  MousePointer,
  Keyboard,
  ExternalLink,
  Settings,
  Bell,
  User,
  Shield,
  Globe,
  Mail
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

export default function CombinedSettings() {
  const [open, setOpen] = useState(false);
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
      <DialogContent className="max-w-3xl h-[85vh] flex flex-col">
        <DialogHeader className="pb-4">
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Settings className="h-6 w-6" /> 
            <TranslatedText textKey="settings.title" defaultText="Settings & Accessibility" />
          </DialogTitle>
          <DialogDescription>
            <TranslatedText 
              textKey="settings.description" 
              defaultText="Customize your experience and accessibility preferences" 
            />
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="accessibility" className="flex-1 overflow-hidden">
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="accessibility" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              <TranslatedText textKey="settings.accessibility" defaultText="Accessibility" />
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <TranslatedText textKey="settings.preferences" defaultText="Preferences" />
            </TabsTrigger>
          </TabsList>
          
          {/* Accessibility Tab */}
          <TabsContent 
            value="accessibility" 
            className="flex-1 overflow-y-auto p-1 mt-4"
            tabIndex={0}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="high-contrast" className="font-medium flex items-center gap-2">
                    <Monitor className="h-4 w-4" />
                    <TranslatedText textKey="a11y.highContrast" defaultText="High Contrast Mode" />
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    <TranslatedText 
                      textKey="a11y.highContrastDescription" 
                      defaultText="Increases contrast and makes text more visible" 
                    />
                  </span>
                </div>
                <Switch
                  id="high-contrast"
                  checked={highContrast}
                  onCheckedChange={setHighContrast}
                  aria-label="Toggle high contrast mode"
                />
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="font-medium flex items-center gap-2">
                  <Type className="h-4 w-4" />
                  <TranslatedText textKey="a11y.fontSize" defaultText="Font Size" />
                </Label>
                <span className="text-sm text-muted-foreground">
                  <TranslatedText 
                    textKey="a11y.fontSizeDescription" 
                    defaultText="Adjust the size of text throughout the application" 
                  />
                </span>
                <RadioGroup 
                  value={fontSize} 
                  onValueChange={setFontSize} 
                  className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                >
                  {fontSizeOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <RadioGroupItem 
                        value={option.value} 
                        id={`font-${option.value}`} 
                        aria-label={`Set font size to ${option.label}`}
                      />
                      <Label htmlFor={`font-${option.value}`} className="cursor-pointer">
                        <TranslatedText 
                          textKey={`a11y.fontSize.${option.value}`} 
                          defaultText={option.label} 
                        />
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="screen-reader" className="font-medium flex items-center gap-2">
                    <ScreenShare className="h-4 w-4" />
                    <TranslatedText 
                      textKey="a11y.screenReader" 
                      defaultText="Screen Reader Optimization" 
                    />
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    <TranslatedText 
                      textKey="a11y.screenReaderDescription" 
                      defaultText="Optimizes content for screen readers and assistive technology" 
                    />
                  </span>
                </div>
                <Switch
                  id="screen-reader"
                  checked={screenReaderOptimized}
                  onCheckedChange={setScreenReaderOptimized}
                  aria-label="Toggle screen reader optimization"
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="reduced-motion" className="font-medium flex items-center gap-2">
                    <MousePointer className="h-4 w-4" />
                    <TranslatedText 
                      textKey="a11y.reducedMotion" 
                      defaultText="Reduced Motion" 
                    />
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    <TranslatedText 
                      textKey="a11y.reducedMotionDescription" 
                      defaultText="Minimizes animations and movement throughout the application" 
                    />
                  </span>
                </div>
                <Switch
                  id="reduced-motion"
                  checked={reducedMotion}
                  onCheckedChange={setReducedMotion}
                  aria-label="Toggle reduced motion"
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="keyboard-mode" className="font-medium flex items-center gap-2">
                    <Keyboard className="h-4 w-4" />
                    <TranslatedText 
                      textKey="a11y.keyboardMode" 
                      defaultText="Enhanced Keyboard Navigation" 
                    />
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    <TranslatedText 
                      textKey="a11y.keyboardModeDescription" 
                      defaultText="Improves navigation with keyboard focus indicators" 
                    />
                  </span>
                </div>
                <Switch
                  id="keyboard-mode"
                  checked={keyboardMode}
                  onCheckedChange={setKeyboardMode}
                  aria-label="Toggle keyboard navigation mode"
                />
              </div>

              <Separator />

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="accessibility-resources">
                  <AccordionTrigger className="flex items-center text-base font-medium">
                    <span className="flex items-center gap-2">
                      <ExternalLink className="h-4 w-4" />
                      <TranslatedText 
                        textKey="a11y.additionalResources" 
                        defaultText="Additional Accessibility Resources" 
                      />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pl-6 pt-2">
                      <p className="text-sm">
                        <TranslatedText 
                          textKey="a11y.resourcesDescription" 
                          defaultText="External resources for additional accessibility support:" 
                        />
                      </p>
                      <ul className="space-y-2 text-sm list-disc pl-4">
                        <li>
                          <a href="https://www.w3.org/WAI/fundamentals/accessibility-intro/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            <TranslatedText 
                              textKey="a11y.resource1" 
                              defaultText="W3C Web Accessibility Initiative" 
                            />
                          </a>
                        </li>
                        <li>
                          <a href="https://www.w3.org/WAI/WCAG21/quickref/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            <TranslatedText 
                              textKey="a11y.resource2" 
                              defaultText="WCAG 2.1 Quick Reference" 
                            />
                          </a>
                        </li>
                        <li>
                          <a href="https://www.a11yproject.com/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            <TranslatedText 
                              textKey="a11y.resource3" 
                              defaultText="The A11Y Project" 
                            />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </TabsContent>
          
          {/* Preferences Tab */}
          <TabsContent 
            value="preferences" 
            className="flex-1 overflow-y-auto p-1 mt-4"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="notification-preference" className="font-medium flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    <TranslatedText 
                      textKey="preferences.notifications" 
                      defaultText="Email Notifications" 
                    />
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    <TranslatedText 
                      textKey="preferences.notificationsDescription" 
                      defaultText="Receive email notifications for important temple updates" 
                    />
                  </span>
                </div>
                <Switch
                  id="notification-preference"
                  defaultChecked={true}
                  aria-label="Toggle email notifications"
                />
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="font-medium flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <TranslatedText 
                    textKey="preferences.communication" 
                    defaultText="Communication Preferences" 
                  />
                </Label>
                <div className="space-y-3 pl-6">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="events-communication" className="text-sm">
                      <TranslatedText 
                        textKey="preferences.eventsUpdates" 
                        defaultText="Temple Events & Updates" 
                      />
                    </Label>
                    <Switch
                      id="events-communication"
                      defaultChecked={true}
                      aria-label="Toggle events and updates communication preference"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="seva-communication" className="text-sm">
                      <TranslatedText 
                        textKey="preferences.sevaBookings" 
                        defaultText="Seva Booking Confirmations" 
                      />
                    </Label>
                    <Switch
                      id="seva-communication"
                      defaultChecked={true}
                      aria-label="Toggle seva booking communication preference"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="educational-communication" className="text-sm">
                      <TranslatedText 
                        textKey="preferences.educationalContent" 
                        defaultText="Educational Content & Courses" 
                      />
                    </Label>
                    <Switch
                      id="educational-communication"
                      defaultChecked={false}
                      aria-label="Toggle educational content communication preference"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex flex-col space-y-1">
                  <Label htmlFor="privacy-preference" className="font-medium flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    <TranslatedText 
                      textKey="preferences.privacySettings" 
                      defaultText="Privacy Settings" 
                    />
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    <TranslatedText 
                      textKey="preferences.privacyDescription" 
                      defaultText="Control how your information is used and shared" 
                    />
                  </span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  aria-label="Manage privacy settings"
                >
                  <TranslatedText 
                    textKey="preferences.managePrivacy" 
                    defaultText="Manage" 
                  />
                </Button>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="font-medium flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <TranslatedText 
                    textKey="preferences.contactInfo" 
                    defaultText="Contact Information" 
                  />
                </Label>
                <div className="rounded-md border p-4 bg-muted/20">
                  <div className="space-y-2">
                    <p className="text-sm font-medium">
                      <TranslatedText 
                        textKey="preferences.emailAddress" 
                        defaultText="Email Address:" 
                      /> <span className="text-muted-foreground">devotee@example.com</span>
                    </p>
                    <p className="text-sm font-medium">
                      <TranslatedText 
                        textKey="preferences.phoneNumber" 
                        defaultText="Phone Number:" 
                      /> <span className="text-muted-foreground">+1 (555) 123-4567</span>
                    </p>
                    <Button 
                      variant="link" 
                      size="sm" 
                      className="p-0 h-auto text-blue-600"
                      aria-label="Update contact information"
                    >
                      <TranslatedText 
                        textKey="preferences.updateContactInfo" 
                        defaultText="Update Contact Information" 
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
        <DialogFooter className="mt-6 flex items-center justify-between">
          <Button variant="outline" onClick={() => setOpen(false)}>
            <TranslatedText textKey="close" defaultText="Close" />
          </Button>
          <div className="text-xs text-muted-foreground">
            <TranslatedText 
              textKey="settings.autoSave" 
              defaultText="All changes are automatically saved" 
            />
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}