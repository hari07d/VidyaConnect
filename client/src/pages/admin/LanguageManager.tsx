import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Languages, 
  Shield, 
  Download, 
  Upload, 
  Edit3, 
  Save, 
  X, 
  Plus,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Globe,
  FileText,
  Settings,
  Trash2
} from "lucide-react";
import { useLanguage, type Language } from "@/hooks/use-language";
import { useToast } from "@/hooks/use-toast";

// Extended language info for admin management
const adminLanguageData: Record<Language, {
  name: string;
  nativeName: string;
  flag: string;
  region: string;
  speakers: string;
  status: 'active' | 'beta' | 'maintenance' | 'deprecated';
  completeness: number;
  lastUpdated: string;
  translators: string[];
  totalKeys: number;
  translatedKeys: number;
  pendingReview: number;
  description: string;
  rtl: boolean;
  enabled: boolean;
}> = {
  en: {
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    region: "Global",
    speakers: "1.5B",
    status: 'active',
    completeness: 100,
    lastUpdated: "2024-01-15",
    translators: ["admin", "john.doe"],
    totalKeys: 1200,
    translatedKeys: 1200,
    pendingReview: 0,
    description: "Primary international language for the temple website",
    rtl: false,
    enabled: true
  },
  kn: {
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
    flag: "🇮🇳",
    region: "Karnataka",
    speakers: "44M",
    status: 'active',
    completeness: 95,
    lastUpdated: "2024-01-12",
    translators: ["priya.sharma", "rajesh.kumar"],
    totalKeys: 1200,
    translatedKeys: 1140,
    pendingReview: 15,
    description: "Official language of Karnataka state",
    rtl: false,
    enabled: true
  },
  te: {
    name: "Telugu",
    nativeName: "తెలుగు",
    flag: "🇮🇳",
    region: "Andhra Pradesh, Telangana",
    speakers: "82M",
    status: 'active',
    completeness: 90,
    lastUpdated: "2024-01-10",
    translators: ["venkat.rao"],
    totalKeys: 1200,
    translatedKeys: 1080,
    pendingReview: 25,
    description: "Language of Andhra Pradesh and Telangana",
    rtl: false,
    enabled: true
  },
  ta: {
    name: "Tamil",
    nativeName: "தமிழ்",
    flag: "🇮🇳",
    region: "Tamil Nadu",
    speakers: "75M",
    status: 'beta',
    completeness: 85,
    lastUpdated: "2024-01-08",
    translators: ["lakshmi.krishnan"],
    totalKeys: 1200,
    translatedKeys: 1020,
    pendingReview: 45,
    description: "Classical language of Tamil Nadu",
    rtl: false,
    enabled: true
  },
  hi: {
    name: "Hindi",
    nativeName: "हिन्दी",
    flag: "🇮🇳",
    region: "Northern India",
    speakers: "600M",
    status: 'active',
    completeness: 88,
    lastUpdated: "2024-01-14",
    translators: ["amit.singh", "neha.gupta"],
    totalKeys: 1200,
    translatedKeys: 1056,
    pendingReview: 20,
    description: "Widely spoken language across northern India",
    rtl: false,
    enabled: true
  },
  sa: {
    name: "Sanskrit",
    nativeName: "संस्कृतम्",
    flag: "🕉️",
    region: "India (Historical)",
    speakers: "25K",
    status: 'maintenance',
    completeness: 75,
    lastUpdated: "2024-01-05",
    translators: ["pandit.sharma"],
    totalKeys: 1200,
    translatedKeys: 900,
    pendingReview: 8,
    description: "Ancient language of Vedic texts and scriptures",
    rtl: false,
    enabled: false
  }
};

// Sample translation keys for demonstration
const sampleTranslationKeys = [
  { key: "templeMainName", category: "temple", priority: "high" },
  { key: "vidyapeethName", category: "education", priority: "high" },
  { key: "aboutUs", category: "navigation", priority: "medium" },
  { key: "onlineServices", category: "services", priority: "medium" },
  { key: "donations", category: "actions", priority: "high" },
  { key: "contact", category: "navigation", priority: "low" }
];

export default function LanguageManager() {
  const { currentLanguage, setLanguage } = useLanguage();
  const { toast } = useToast();
  const [editingLanguage, setEditingLanguage] = useState<Language | null>(null);
  const [languageData, setLanguageData] = useState(adminLanguageData);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'beta': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'maintenance': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'deprecated': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleSaveLanguage = (language: Language) => {
    setEditingLanguage(null);
    toast({
      title: "Language Updated",
      description: `${languageData[language].name} settings have been saved.`,
    });
  };

  const handleToggleLanguage = (language: Language) => {
    setLanguageData(prev => ({
      ...prev,
      [language]: {
        ...prev[language],
        enabled: !prev[language].enabled
      }
    }));
  };

  const handleExportTranslations = () => {
    toast({
      title: "Export Started",
      description: "Translation files are being prepared for download.",
    });
  };

  const handleImportTranslations = () => {
    toast({
      title: "Import Ready",
      description: "Please select the translation files to upload.",
    });
  };

  const LanguageStatusIcon = ({ status }: { status: string }) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'beta': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'maintenance': return <AlertTriangle className="h-4 w-4 text-orange-600" />;
      default: return <X className="h-4 w-4 text-red-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-red-100 to-orange-200 dark:from-red-800/50 dark:to-orange-700/40 rounded-lg">
              <Languages className="h-6 w-6 text-red-700 dark:text-red-300" />
            </div>
            Language Management
            <Badge variant="destructive" className="text-xs">
              ADMIN ONLY
            </Badge>
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage multilingual content, translations, and language settings
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleExportTranslations} variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export All
          </Button>
          <Button onClick={handleImportTranslations} variant="outline" className="gap-2">
            <Upload className="h-4 w-4" />
            Import
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="languages">Languages</TabsTrigger>
          <TabsTrigger value="translations">Translations</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Languages</CardTitle>
                <Globe className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">6</div>
                <p className="text-xs text-muted-foreground">
                  5 active, 1 disabled
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Translation Keys</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,200</div>
                <p className="text-xs text-muted-foreground">
                  Total translatable strings
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Translators</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">
                  Contributing to translations
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">113</div>
                <p className="text-xs text-muted-foreground">
                  Awaiting approval
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Language Status Grid */}
          <Card>
            <CardHeader>
              <CardTitle>Language Status Overview</CardTitle>
              <CardDescription>Current status and completion rates for all languages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(languageData).map(([key, data]) => {
                  const language = key as Language;
                  return (
                    <div key={language} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{data.flag}</span>
                          <div>
                            <p className="font-medium">{data.name}</p>
                            <p className="text-sm text-muted-foreground">{data.nativeName}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <LanguageStatusIcon status={data.status} />
                          <Switch
                            checked={data.enabled}
                            onCheckedChange={() => handleToggleLanguage(language)}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Completion</span>
                          <span>{data.completeness}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${data.completeness}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{data.translatedKeys}/{data.totalKeys} keys</span>
                        <Badge className={getStatusColor(data.status)}>
                          {data.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Languages Tab */}
        <TabsContent value="languages" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Object.entries(languageData).map(([key, data]) => {
              const language = key as Language;
              const isEditing = editingLanguage === language;
              
              return (
                <Card key={language} className={isEditing ? 'border-primary' : ''}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{data.flag}</span>
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            {data.name}
                            <Badge className={getStatusColor(data.status)}>
                              {data.status}
                            </Badge>
                          </CardTitle>
                          <CardDescription>{data.nativeName}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {data.enabled ? (
                          <Eye className="h-4 w-4 text-green-600" />
                        ) : (
                          <EyeOff className="h-4 w-4 text-gray-400" />
                        )}
                        {isEditing ? (
                          <div className="flex gap-1">
                            <Button size="sm" onClick={() => handleSaveLanguage(language)}>
                              <Save className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setEditingLanguage(null)}>
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <Button size="sm" variant="outline" onClick={() => setEditingLanguage(language)}>
                            <Edit3 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor={`region-${language}`}>Region</Label>
                            <Input id={`region-${language}`} defaultValue={data.region} />
                          </div>
                          <div>
                            <Label htmlFor={`speakers-${language}`}>Speakers</Label>
                            <Input id={`speakers-${language}`} defaultValue={data.speakers} />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor={`description-${language}`}>Description</Label>
                          <Textarea id={`description-${language}`} defaultValue={data.description} />
                        </div>
                        <div className="flex items-center justify-between">
                          <Label htmlFor={`enabled-${language}`}>Enable Language</Label>
                          <Switch
                            id={`enabled-${language}`}
                            checked={data.enabled}
                            onCheckedChange={() => handleToggleLanguage(language)}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Region</p>
                            <p className="font-medium">{data.region}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Speakers</p>
                            <p className="font-medium">{data.speakers}</p>
                          </div>
                        </div>
                        
                        <div className="text-sm">
                          <p className="text-muted-foreground">Description</p>
                          <p className="text-sm">{data.description}</p>
                        </div>

                        <Separator />

                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Translated</p>
                            <p className="font-medium">{data.translatedKeys}/{data.totalKeys}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Pending</p>
                            <p className="font-medium">{data.pendingReview}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Progress</p>
                            <p className="font-medium">{data.completeness}%</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {data.translators.map(translator => (
                            <Badge key={translator} variant="secondary" className="text-xs">
                              {translator}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Translations Tab */}
        <TabsContent value="translations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Translation Keys Management</CardTitle>
              <CardDescription>
                Manage individual translation keys and their values across languages
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Input placeholder="Search translation keys..." className="max-w-sm" />
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Key
                  </Button>
                </div>

                <div className="border rounded-lg">
                  <div className="p-4 border-b bg-muted/50">
                    <div className="grid grid-cols-5 gap-4 text-sm font-medium">
                      <div>Key</div>
                      <div>Category</div>
                      <div>Priority</div>
                      <div>Languages</div>
                      <div>Actions</div>
                    </div>
                  </div>
                  <ScrollArea className="h-[400px]">
                    {sampleTranslationKeys.map((item, index) => (
                      <div key={index} className="p-4 border-b last:border-b-0">
                        <div className="grid grid-cols-5 gap-4 text-sm items-center">
                          <div className="font-mono text-xs bg-muted px-2 py-1 rounded">
                            {item.key}
                          </div>
                          <Badge variant="outline">{item.category}</Badge>
                          <Badge 
                            className={
                              item.priority === 'high' ? 'bg-red-100 text-red-800' :
                              item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }
                          >
                            {item.priority}
                          </Badge>
                          <div className="flex gap-1">
                            {Object.keys(languageData).slice(0, 4).map(lang => (
                              <div
                                key={lang}
                                className="w-6 h-6 rounded-full bg-green-100 border border-green-300 flex items-center justify-center text-xs"
                                title={`Translated to ${lang}`}
                              >
                                ✓
                              </div>
                            ))}
                          </div>
                          <div className="flex gap-1">
                            <Button size="sm" variant="outline">
                              <Edit3 className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </ScrollArea>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Global Language Settings</CardTitle>
              <CardDescription>
                Configure system-wide language preferences and behavior
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto-detect Language</Label>
                      <p className="text-sm text-muted-foreground">
                        Automatically detect user's preferred language
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Fallback to English</Label>
                      <p className="text-sm text-muted-foreground">
                        Use English when translation is missing
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>RTL Support</Label>
                      <p className="text-sm text-muted-foreground">
                        Enable right-to-left text direction
                      </p>
                    </div>
                    <Switch />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Default Language</Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      Default language for new users
                    </p>
                    <select className="w-full p-2 border rounded-lg">
                      <option value="en">English</option>
                      <option value="kn">Kannada</option>
                      <option value="hi">Hindi</option>
                    </select>
                  </div>

                  <div>
                    <Label>Translation Cache Duration</Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      How long to cache translations (hours)
                    </p>
                    <Input type="number" defaultValue="24" />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex justify-end gap-2">
                <Button variant="outline">Reset to Defaults</Button>
                <Button>Save Settings</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}