import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function YoutubeLinksManager() {
  const { toast } = useToast();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">YouTube Links Management</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>YouTube Links</CardTitle>
          <CardDescription>
            Manage temple YouTube video links and playlists.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>YouTube links management interface coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
