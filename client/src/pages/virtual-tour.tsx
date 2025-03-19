import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import VirtualTourViewer from "@/components/VirtualTour/VirtualTourViewer";
import TranslatedText from "@/components/TranslatedText";

export default function VirtualTourPage() {
  return (
    <div className="container mx-auto py-8 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>
            <TranslatedText textKey="tourTitle" as="h1" />
          </CardTitle>
          <CardDescription>
            <TranslatedText textKey="tourDescription" />
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VirtualTourViewer />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <TranslatedText textKey="tourInstructions" as="h2" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-2">
            <li><TranslatedText textKey="tourTip1" /></li>
            <li><TranslatedText textKey="tourTip2" /></li>
            <li><TranslatedText textKey="tourTip3" /></li>
            <li><TranslatedText textKey="tourTip4" /></li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}