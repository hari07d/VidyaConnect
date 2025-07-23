import React, { useState } from "react";
import { useLanguage, type Language, languageLabels } from "@/hooks/use-language";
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
import { 
  Globe, 
  Check, 
  Languages, 
  Settings, 
  Shield, 
  Eye,
  Download,
  Upload,
  FileText,
  Users
} from "lucide-react";
import TranslatedText from "@/components/TranslatedText";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

// Enhanced language information for admin view
const languageAdminInfo: Record<Language, { 
  name: string, 
  nativeName: string, 
  description: string,
  region: string,
  speakers: string,
  status: 'active' | 'beta' | 'maintenance',
  completeness: number,
  lastUpdated: string
}> = {
  en: { 
    name: "English", 
    nativeName: "English", 
    description: "International language widely used in temple communication",
    region: "Global",
    speakers: "1.5B",
    status: 'active',
    completeness: 100,
    lastUpdated: "2024-01-15"
  },
  kn: { 
    name: "Kannada", 
    nativeName: "ಕನ್ನಡ", 
    description: "The official language of Karnataka state",
    region: "Karnataka",
    speakers: "44M",
    status: 'active',
    completeness: 95,
    lastUpdated: "2024-01-12"
  },
  te: { 
    name: "Telugu", 
    nativeName: "తెలుగు", 
    description: "Language of Andhra Pradesh and Telangana",
    region: "Andhra Pradesh, Telangana",
    speakers: "82M",
    status: 'active',
    completeness: 90,
    lastUpdated: "2024-01-10"
  },
  ta: { 
    name: "Tamil", 
    nativeName: "தமிழ்", 
    description: "Classical language of Tamil Nadu with rich history",
    region: "Tamil Nadu",
    speakers: "75M",
    status: 'beta',
    completeness: 85,
    lastUpdated: "2024-01-08"
  },
  hi: { 
    name: "Hindi", 
    nativeName: "हिन्दी", 
    description: "Widely spoken language across northern India",
    region: "Northern India",
    speakers: "600M",
    status: 'active',
    completeness: 88,
    lastUpdated: "2024-01-14"
  },
  sa: { 
    name: "Sanskrit", 
    nativeName: "संस्कृतम्", 
    description: "Ancient language of Vedic texts and Hindu scriptures",
    region: "India (Historical)",
    speakers: "25K",
    status: 'maintenance',
    completeness: 75,
    lastUpdated: "2024-01-05"
  },
};

// Language flags
const languageFlags: Record<Language, string> = {
  en: "🇬🇧",
  kn: "🇮🇳",
  te: "🇮🇳", 
  ta: "🇮🇳",
  hi: "🇮🇳",
  sa: "🕉️",
};

interface PrivateLanguageSelectorProps {
  showAdvanced?: boolean;
  allowTranslationManagement?: boolean;
}

export default function PrivateLanguageSelector({ 
  showAdvanced = true, 
  allowTranslationManagement = true 
}: PrivateLanguageSelectorProps) {
  const { currentLanguage, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [selectedLanguages, setSelectedLanguages] = useState<Language[]>([currentLanguage]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'beta': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'maintenance': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleLanguageSelect = (language: Language) => {
    setLanguage(language);
    if (!showAdvanced) {
      setOpen(false);
    }
  };

  const toggleLanguageSelection = (language: Language) => {
    setSelectedLanguages(prev => 
      prev.includes(language) 
        ? prev.filter(l => l !== language)
        : [...prev, language]
    );
  };

  const exportTranslations = () => {
    // Mock export functionality
    console.log('Exporting translations for languages:', selectedLanguages);
  };

  const importTranslations = () => {
    // Mock import functionality
    console.log('Importing translations...');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full md:w-auto h-8 px-3 text-sm font-medium transition-all duration-300 hover:bg-primary/5 flex items-center gap-2 border-amber-300/50 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <Shield className="h-4 w-4 text-amber-600" />
          <Languages className="h-4 w-4 text-orange-600" />
          <span className="hidden md:inline ml-1 text-amber-800 dark:text-amber-200">
            {languageAdminInfo[currentLanguage]?.nativeName || "Admin"}
          </span>
          <Badge variant="secondary" className="ml-1 text-xs">
            Admin
          </Badge>
        </Button>
      </DialogTrigger>

      <DialogContent className="w-full max-w-2xl max-h-[90vh] overflow-hidden border-amber-300/40 dark:border-amber-700/40 bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/40 dark:to-black/70">
        {/* Decorative admin pattern background */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="adminPattern" patternUnits="userSpaceOnUse" width="40" height="40" patternTransform="rotate(45)">
              <path d="M0,20 L20,0 M20,40 L40,20 M10,10 L30,30" stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx="20" cy="20" r="2" fill="currentColor" opacity="0.3" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#adminPattern)" />
          </svg>
        </div>

        {/* Header with admin indicators */}
        <DialogHeader className="pb-4 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-red-500 to-amber-400"></div>
          <DialogTitle className="flex items-center gap-3 text-xl pt-3">
            <div className="p-2 bg-gradient-to-br from-amber-100 to-red-200 dark:from-amber-800/50 dark:to-red-700/40 rounded-full shadow-md">
              <Shield className="h-6 w-6 text-red-700 dark:text-red-300" /> 
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-red-800 dark:text-red-200 font-serif tracking-wide">
                  Language Administration
                </span>
                <Badge variant="destructive" className="text-xs">
                  PRIVATE
                </Badge>
              </div>
              <p className="text-sm text-red-600 dark:text-red-400 font-normal mt-1">
                Advanced language management and translation tools
              </p>
            </div>
          </DialogTitle>

          {/* Admin controls toggle */}
          {showAdvanced && (
            <div className="flex items-center gap-3 mt-3 p-3 bg-amber-100/50 dark:bg-amber-900/20 rounded-lg border border-amber-200/50">
              <Settings className="h-4 w-4 text-amber-700" />
              <Label htmlFor="advanced-mode" className="text-sm font-medium text-amber-800 dark:text-amber-200">
                Advanced Mode
              </Label>
              <Switch 
                id="advanced-mode"
                checked={showAdvancedOptions}
                onCheckedChange={setShowAdvancedOptions}
              />
            </div>
          )}
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-4">
            {/* Language Selection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(languageAdminInfo).map(([key, info]) => {
                const language = key as Language;
                const isSelected = currentLanguage === language;
                const isMultiSelected = selectedLanguages.includes(language);
                
                return (
                  <div
                    key={language}
                    className={`relative p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer group ${
                      isSelected 
                        ? 'border-amber-400 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/40 dark:to-orange-900/40 shadow-lg' 
                        : 'border-gray-200 hover:border-amber-200 hover:bg-amber-50/50 dark:border-gray-700 dark:hover:border-amber-700/50'
                    }`}
                    onClick={() => handleLanguageSelect(language)}
                  >
                    {/* Multi-selection checkbox for advanced mode */}
                    {showAdvancedOptions && allowTranslationManagement && (
                      <div className="absolute top-2 right-2">
                        <input
                          type="checkbox"
                          checked={isMultiSelected}
                          onChange={(e) => {
                            e.stopPropagation();
                            toggleLanguageSelection(language);
                          }}
                          className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
                        />
                      </div>
                    )}

                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{languageFlags[language]}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                            {info.name}
                          </h3>
                          {isSelected && <Check className="h-4 w-4 text-amber-600" />}
                        </div>
                        
                        <p className="text-lg font-medium text-amber-700 dark:text-amber-300 mb-2">
                          {info.nativeName}
                        </p>
                        
                        {/* Status and completion info */}
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getStatusColor(info.status)}>
                            {info.status.toUpperCase()}
                          </Badge>
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            {info.completeness}% complete
                          </span>
                        </div>

                        {/* Advanced info */}
                        {showAdvancedOptions && (
                          <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400 mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                            <div>Region: {info.region}</div>
                            <div>Speakers: {info.speakers}</div>
                            <div>Last Updated: {info.lastUpdated}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Advanced Management Tools */}
            {showAdvancedOptions && allowTranslationManagement && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Translation Management
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={exportTranslations}
                      disabled={selectedLanguages.length === 0}
                      className="flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Export Selected
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={importTranslations}
                      className="flex items-center gap-2"
                    >
                      <Upload className="h-4 w-4" />
                      Import Translations
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      <Users className="h-4 w-4" />
                      Manage Translators
                    </Button>
                  </div>

                  {selectedLanguages.length > 0 && (
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800/50">
                      <p className="text-sm text-blue-800 dark:text-blue-200">
                        Selected {selectedLanguages.length} language(s) for bulk operations: {' '}
                        {selectedLanguages.map(lang => languageAdminInfo[lang].name).join(', ')}
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </ScrollArea>

        <DialogFooter className="mt-4 pt-4 border-t border-amber-200/50">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <Eye className="h-3 w-3" />
              Admin Interface • Restricted Access
            </div>
            <Button
              onClick={() => setOpen(false)}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
            >
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}