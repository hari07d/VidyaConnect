import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import VirtualTourViewer from "@/components/VirtualTour/VirtualTourViewer";

export default function VirtualTourPage() {
  return (
    <div className="container mx-auto py-8 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Virtual Temple Tour</CardTitle>
          <CardDescription>
            Experience a 360-degree immersive tour of Sri Pejawara Adhokshaja Matha
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VirtualTourViewer />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tour Instructions</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-2">
            <li>Click and drag to look around in 360 degrees</li>
            <li>Use mouse wheel or pinch gestures to zoom in/out</li>
            <li>Click on hotspots (marked with icons) to view information or move to different areas</li>
            <li>Use the scene buttons at the top to quickly navigate between different temple locations</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
