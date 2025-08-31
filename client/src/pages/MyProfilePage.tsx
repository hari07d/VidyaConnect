import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Users, Briefcase, Edit, Plus } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";
import ProfileRegistration from "@/components/profile/ProfileRegistration";
import FamilyMembersSection from "@/components/profile/FamilyMembersSection";
import MySevaSection from "@/components/profile/MySevaSection";

export default function MyProfilePage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full text-white">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                <TranslatedText textKey="myProfile" defaultText="My Profile" />
              </h1>
              <p className="text-gray-600">
                <TranslatedText textKey="manageProfileFamilySeva" defaultText="Manage your profile, family members, and seva activities" />
              </p>
            </div>
          </div>
        </div>

        {/* Profile Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="hidden md:inline">
                <TranslatedText textKey="profile" defaultText="Profile" />
              </span>
            </TabsTrigger>
            <TabsTrigger value="family" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden md:inline">
                <TranslatedText textKey="family" defaultText="Family" />
              </span>
            </TabsTrigger>
            <TabsTrigger value="seva" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              <span className="hidden md:inline">
                <TranslatedText textKey="mySeva" defaultText="My Seva" />
              </span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <ProfileRegistration />
          </TabsContent>

          <TabsContent value="family" className="mt-6">
            <FamilyMembersSection />
          </TabsContent>

          <TabsContent value="seva" className="mt-6">
            <MySevaSection />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}