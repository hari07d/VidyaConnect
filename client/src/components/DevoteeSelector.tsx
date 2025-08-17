import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Users, Plus, UserCheck, Phone, MapPin } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface DevoteeSelectorProps {
  selectedDevoteeId?: number;
  onDevoteeSelect: (devoteeId: number) => void;
  onNewDevotee: () => void;
  className?: string;
}

export function DevoteeSelector({
  selectedDevoteeId,
  onDevoteeSelect,
  onNewDevotee,
  className = "",
}: DevoteeSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"list" | "cards">("list");

  // Fetch devotees
  const { data: devotees = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/devotees"],
  });

  // Filter devotees based on search and group
  const filteredDevotees = devotees.filter(devotee => {
    const matchesSearch = !searchQuery || 
      devotee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (devotee.mobileNumber && devotee.mobileNumber.includes(searchQuery)) ||
      (devotee.address && devotee.address.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesGroup = selectedGroup === "all" || devotee.devoteeGroup === selectedGroup;
    
    return matchesSearch && matchesGroup;
  });

  // Get unique devotee groups
  const devoteeGroups = Array.from(new Set(devotees.map(d => d.devoteeGroup))).filter(Boolean);

  const selectedDevotee = devotees.find(d => d.id === selectedDevoteeId);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-orange-600" />
          <h3 className="font-medium text-orange-800">Select Devotee</h3>
          <Badge variant="outline" className="text-xs">
            {filteredDevotees.length} of {devotees.length}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setViewMode(viewMode === "list" ? "cards" : "list")}
          >
            {viewMode === "list" ? "Card View" : "List View"}
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={onNewDevotee}
            className="bg-orange-500 hover:bg-orange-600"
          >
            <Plus className="h-3 w-3 mr-1" />
            New Devotee
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-orange-500" />
          <Input
            placeholder="Search by name, mobile, or address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-orange-200 focus-visible:ring-orange-500"
          />
        </div>

        <div className="flex gap-2">
          <Select value={selectedGroup} onValueChange={setSelectedGroup}>
            <SelectTrigger className="w-48 border-orange-200">
              <SelectValue placeholder="Filter by group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Groups</SelectItem>
              {devoteeGroups.map(group => (
                <SelectItem key={group} value={group}>
                  {group}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSearchQuery("")}
              className="text-orange-600"
            >
              Clear Search
            </Button>
          )}
        </div>
      </div>

      {/* Selected Devotee Display */}
      {selectedDevotee && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-4">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-medium text-green-800 flex items-center gap-2">
                  <UserCheck className="h-4 w-4" />
                  Selected: {selectedDevotee.name}
                </h4>
                <div className="mt-2 space-y-1 text-sm text-green-700">
                  {selectedDevotee.mobileNumber && (
                    <div className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {selectedDevotee.mobileNumber}
                    </div>
                  )}
                  {selectedDevotee.address && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {selectedDevotee.address}
                    </div>
                  )}
                </div>
              </div>
              <Badge variant="secondary">
                {selectedDevotee.devoteeGroup}
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-8">
          <div className="animate-spin h-6 w-6 border-2 border-orange-500 border-t-transparent rounded-full mx-auto mb-2"></div>
          <p className="text-sm text-orange-600">Loading devotees...</p>
        </div>
      )}

      {/* No Results */}
      {!isLoading && filteredDevotees.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p className="font-medium">No devotees found</p>
          <p className="text-sm">Try adjusting your search criteria</p>
        </div>
      )}

      {/* Devotee List/Cards */}
      {!isLoading && filteredDevotees.length > 0 && (
        <div className="space-y-3">
          {viewMode === "list" ? (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {filteredDevotees.map(devotee => (
                <div
                  key={devotee.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedDevoteeId === devotee.id
                      ? "border-orange-500 bg-orange-50"
                      : "border-gray-200 hover:border-orange-300 hover:bg-orange-50/50"
                  }`}
                  onClick={() => onDevoteeSelect(devotee.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{devotee.name}</h4>
                      <div className="text-sm text-gray-600 space-y-0.5">
                        {devotee.mobileNumber && (
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {devotee.mobileNumber}
                          </div>
                        )}
                        {devotee.rashi && devotee.nakshatra && (
                          <div className="text-xs text-gray-500">
                            {devotee.rashi} • {devotee.nakshatra}
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {devotee.devoteeGroup}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-3 max-h-60 overflow-y-auto">
              {filteredDevotees.map(devotee => (
                <Card
                  key={devotee.id}
                  className={`cursor-pointer transition-colors ${
                    selectedDevoteeId === devotee.id
                      ? "border-orange-500 bg-orange-50"
                      : "border-gray-200 hover:border-orange-300"
                  }`}
                  onClick={() => onDevoteeSelect(devotee.id)}
                >
                  <CardContent className="pt-3 pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h4 className="font-medium text-sm">{devotee.name}</h4>
                        {devotee.mobileNumber && (
                          <div className="flex items-center gap-1 text-xs text-gray-600">
                            <Phone className="h-3 w-3" />
                            {devotee.mobileNumber}
                          </div>
                        )}
                        {devotee.address && (
                          <div className="flex items-center gap-1 text-xs text-gray-600">
                            <MapPin className="h-3 w-3" />
                            <span className="truncate">{devotee.address}</span>
                          </div>
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {devotee.devoteeGroup}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}