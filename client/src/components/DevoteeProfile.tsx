import { useState } from "react";
import { X, User, Mail, Phone, MapPin, Calendar, Users, TrendingUp } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Devotee } from "@shared/schema";
import { DevoteeBookingHistory } from "./DevoteeBookingHistory";
import { DevoteeProgressTracker } from "./spiritual/devotee-progress-tracker";

interface DevoteeProfileProps {
  devotee: Devotee;
  onClose: () => void;
}

export default function DevoteeProfile({ devotee, onClose }: DevoteeProfileProps) {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-3">
              <User className="h-6 w-6 text-orange-600" />
              {devotee.name}
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="spiritual">Spiritual Journey</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6 mt-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
              
              {devotee.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-700">{devotee.email}</span>
                </div>
              )}
              
              {devotee.mobileNumber && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-700">{devotee.mobileNumber}</span>
                </div>
              )}
              
              {devotee.whatsappNumber && devotee.whatsappNumber !== devotee.mobileNumber && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-green-500" />
                  <span className="text-gray-700">{devotee.whatsappNumber} (WhatsApp)</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Personal Details</h3>
              
              {devotee.dateOfBirth && (
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-700">
                    {new Date(devotee.dateOfBirth).toLocaleDateString()}
                  </span>
                </div>
              )}
              
              {devotee.gender && (
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-700 capitalize">{devotee.gender}</span>
                </div>
              )}
              
              {devotee.devoteeGroup && (
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-gray-500" />
                  <Badge variant="secondary">{devotee.devoteeGroup}</Badge>
                </div>
              )}
            </div>
          </div>

          {/* Address Information */}
          {(devotee.address || devotee.city || devotee.state) && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Address</h3>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gray-500 mt-1" />
                <div className="text-gray-700">
                  {devotee.address && <div>{devotee.address}</div>}
                  <div>
                    {[devotee.city, devotee.state, devotee.country]
                      .filter(Boolean)
                      .join(", ")}
                    {devotee.pincode && ` - ${devotee.pincode}`}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Spiritual Information */}
          {(devotee.rashi || devotee.nakshatra || devotee.gotra) && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Spiritual Information</h3>
              <div className="flex gap-2 flex-wrap">
                {devotee.rashi && (
                  <Badge variant="outline">Rashi: {devotee.rashi}</Badge>
                )}
                {devotee.nakshatra && (
                  <Badge variant="outline">Nakshatra: {devotee.nakshatra}</Badge>
                )}
                {devotee.gotra && (
                  <Badge variant="outline">Gotra: {devotee.gotra}</Badge>
                )}
              </div>
            </div>
          )}

          {/* Family Members */}
          {devotee.familyMembers && Array.isArray(devotee.familyMembers) && devotee.familyMembers.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Family Members</h3>
              <div className="space-y-2">
                {(devotee.familyMembers as any[]).map((member: any, index: number) => (
                  <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <span className="font-medium">{member.name}</span>
                      <span className="text-gray-600 ml-2">({member.relation})</span>
                    </div>
                    <div className="flex gap-2">
                      {member.rashi && (
                        <Badge variant="outline" className="text-xs">
                          {member.rashi}
                        </Badge>
                      )}
                      {member.nakshatra && (
                        <Badge variant="outline" className="text-xs">
                          {member.nakshatra}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Special Notes */}
          {devotee.specialNotes && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Special Notes</h3>
              <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{devotee.specialNotes}</p>
            </div>
          )}

          </TabsContent>

          <TabsContent value="spiritual" className="space-y-6 mt-6">
            <DevoteeProgressTracker devotee={devotee} showAnimations={true} />
          </TabsContent>

          <TabsContent value="history" className="space-y-6 mt-6">
            <DevoteeBookingHistory devoteeId={devotee.id} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}