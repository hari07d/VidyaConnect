import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import TranslatedText from '@/components/TranslatedText';
import PageHeader from '@/components/layout/PageHeader';
import { Youtube, Radio, Video, Tv, Volume2, FileAudio, Smartphone } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

const LiveStreamPage: React.FC = () => {
  const [activeStream, setActiveStream] = useState('main');

  // Function to render the active stream content
  const renderStreamContent = () => {
    switch (activeStream) {
      case 'main':
        return (
          <div className="aspect-video rounded-lg overflow-hidden bg-gray-800">
            {/* Replace with actual YouTube embed */}
            <iframe 
              src="https://www.youtube.com/embed/live_stream?channel=UC5yo7SbPH-U8PSuhJMXF8xA" 
              className="w-full h-full" 
              frameBorder="0" 
              allowFullScreen
              title="Main Temple Live Stream"
            ></iframe>
          </div>
        );
      case 'telugu':
        return (
          <div className="aspect-video rounded-lg overflow-hidden bg-gray-800">
            <iframe 
              src="https://www.youtube.com/embed/live_stream?channel=UC5yo7SbPH-U8PSuhJMXF8xA&lang=te" 
              className="w-full h-full" 
              frameBorder="0" 
              allowFullScreen
              title="Telugu Temple Live Stream"
            ></iframe>
          </div>
        );
      case 'kannada':
        return (
          <div className="aspect-video rounded-lg overflow-hidden bg-gray-800">
            <iframe 
              src="https://www.youtube.com/embed/live_stream?channel=UC5yo7SbPH-U8PSuhJMXF8xA&lang=kn" 
              className="w-full h-full" 
              frameBorder="0" 
              allowFullScreen
              title="Kannada Temple Live Stream"
            ></iframe>
          </div>
        );
      case 'hindi':
        return (
          <div className="aspect-video rounded-lg overflow-hidden bg-gray-800">
            <iframe 
              src="https://www.youtube.com/embed/live_stream?channel=UC5yo7SbPH-U8PSuhJMXF8xA&lang=hi" 
              className="w-full h-full" 
              frameBorder="0" 
              allowFullScreen
              title="Hindi Temple Live Stream"
            ></iframe>
          </div>
        );
      case 'radio':
        return (
          <div className="p-8 text-center bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
            <Radio className="w-16 h-16 text-orange-500 mx-auto mb-6" />
            <h3 className="text-xl font-semibold mb-4">
              <TranslatedText en="Temple Radio Live" />
            </h3>
            <audio
              controls
              className="w-full max-w-md mx-auto"
              autoPlay
            >
              <source src="https://example.com/temple-radio-stream.mp3" type="audio/mpeg" />
              <TranslatedText en="Your browser does not support the audio element." />
            </audio>
          </div>
        );
      default:
        return (
          <div className="p-8 text-center bg-gray-100 rounded-lg">
            <TranslatedText en="Select a stream from the options below." />
          </div>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title={<TranslatedText textKey="liveDarshan" defaultText="Live Darshan" />}
        description={<TranslatedText textKey="liveStreamDescription" defaultText="Experience temple ceremonies and events live" />}
        icon={<Tv className="h-8 w-8 text-primary" />}
      />

      <div className="my-8">
        {renderStreamContent()}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Tv className="h-5 w-5 text-orange-500" />
              <TranslatedText textKey="svbcChannel" defaultText="SVBC Channel" />
            </CardTitle>
            <CardDescription>
              <TranslatedText textKey="mainTempleLiveStream" defaultText="Main temple live stream" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="outline" 
                className="border-orange-200 hover:bg-orange-100"
                onClick={() => setActiveStream('main')}
              >
                <TranslatedText textKey="watchLive" defaultText="Watch Live" />
              </Button>
              <div className="grid grid-cols-2 gap-1">
                <a 
                  href="http://www.youtube.com/@ppvp_bangalore" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button 
                    variant="outline" 
                    className="w-full border-orange-200 hover:bg-orange-100"
                    size="sm"
                  >
                    <Youtube className="mr-1 h-3 w-3" />
                    <TranslatedText textKey="ppvpChannel" defaultText="PPVP" />
                  </Button>
                </a>
                <a 
                  href="http://www.youtube.com/@VishweshaVani" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button 
                    variant="outline" 
                    className="w-full border-orange-200 hover:bg-orange-100"
                    size="sm"
                  >
                    <Youtube className="mr-1 h-3 w-3" />
                    <TranslatedText textKey="vishweshaVani" defaultText="VishweshaVani" />
                  </Button>
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Radio className="h-5 w-5 text-blue-500" />
              <TranslatedText textKey="templeRadio" defaultText="Temple Radio" />
            </CardTitle>
            <CardDescription>
              <TranslatedText textKey="bhajansAndTalks" defaultText="Bhajans and spiritual talks" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="outline" 
                className="border-blue-200 hover:bg-blue-100"
                onClick={() => setActiveStream('radio')}
              >
                <Volume2 className="mr-2 h-4 w-4" />
                <TranslatedText textKey="listenLive" defaultText="Listen Live" />
              </Button>
              <a 
                href="https://soundcloud.com/temple-radio" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  variant="outline" 
                  className="w-full border-blue-200 hover:bg-blue-100"
                >
                  <FileAudio className="mr-2 h-4 w-4" />
                  <TranslatedText textKey="archives" defaultText="Archives" />
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-green-500" />
              <TranslatedText textKey="mobileApp" defaultText="Mobile App" />
            </CardTitle>
            <CardDescription>
              <TranslatedText textKey="downloadApp" defaultText="Download our mobile application" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              <a 
                href="https://play.google.com/store/apps" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  variant="outline" 
                  className="w-full border-green-200 hover:bg-green-100"
                >
                  <TranslatedText textKey="android" defaultText="Android" />
                </Button>
              </a>
              <a 
                href="https://apps.apple.com/us/app" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  variant="outline" 
                  className="w-full border-green-200 hover:bg-green-100"
                >
                  <TranslatedText textKey="ios" defaultText="iOS" />
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>
            <TranslatedText textKey="languageStreams" defaultText="Language Streams" />
          </CardTitle>
          <CardDescription>
            <TranslatedText textKey="watchInDifferentLanguages" defaultText="Watch live streams in different languages" />
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="all" onClick={() => setActiveStream('main')}>
                <TranslatedText textKey="main" defaultText="Main" />
              </TabsTrigger>
              <TabsTrigger value="telugu" onClick={() => setActiveStream('telugu')}>
                <TranslatedText textKey="telugu" defaultText="Telugu" />
              </TabsTrigger>
              <TabsTrigger value="kannada" onClick={() => setActiveStream('kannada')}>
                <TranslatedText textKey="kannada" defaultText="Kannada" />
              </TabsTrigger>
              <TabsTrigger value="hindi" onClick={() => setActiveStream('hindi')}>
                <TranslatedText textKey="hindi" defaultText="Hindi" />
              </TabsTrigger>
            </TabsList>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StreamCard 
                title="Main Stream"
                description="Daily ceremonies and events" 
                icon={<Video className="h-8 w-8 text-orange-500" />}
                onClick={() => setActiveStream('main')}
              />
              
              <StreamCard 
                title="Telugu Stream"
                description="With Telugu commentary" 
                icon={<Video className="h-8 w-8 text-purple-500" />}
                onClick={() => setActiveStream('telugu')}
              />
              
              <StreamCard 
                title="Kannada Stream"
                description="With Kannada commentary" 
                icon={<Video className="h-8 w-8 text-blue-500" />}
                onClick={() => setActiveStream('kannada')}
              />
              
              <StreamCard 
                title="Hindi Stream"
                description="With Hindi commentary" 
                icon={<Video className="h-8 w-8 text-green-500" />}
                onClick={() => setActiveStream('hindi')}
              />
            </div>
          </Tabs>
        </CardContent>
      </Card>

      <div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
        <h3 className="text-lg font-semibold mb-2">
          <TranslatedText textKey="liveStreamSchedule" defaultText="Live Stream Schedule" />
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium mb-2">
              <TranslatedText textKey="morningSchedule" defaultText="Morning Schedule" />
            </h4>
            <ul className="space-y-1 text-sm">
              <li className="flex justify-between">
                <span><TranslatedText textKey="suprabhatam" defaultText="Suprabhatam" /></span>
                <span>5:00 AM - 5:30 AM</span>
              </li>
              <li className="flex justify-between">
                <span><TranslatedText textKey="morningArchana" defaultText="Morning Archana" /></span>
                <span>6:00 AM - 7:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span><TranslatedText textKey="vishnuSahasranamam" defaultText="Vishnu Sahasranamam" /></span>
                <span>8:00 AM - 9:00 AM</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">
              <TranslatedText textKey="eveningSchedule" defaultText="Evening Schedule" />
            </h4>
            <ul className="space-y-1 text-sm">
              <li className="flex justify-between">
                <span><TranslatedText textKey="eveningAarti" defaultText="Evening Aarti" /></span>
                <span>6:30 PM - 7:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span><TranslatedText textKey="bhajanSession" defaultText="Bhajan Session" /></span>
                <span>7:30 PM - 8:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span><TranslatedText textKey="nightArchana" defaultText="Night Archana" /></span>
                <span>9:00 PM - 9:30 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for stream cards
const StreamCard: React.FC<{
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
}> = ({ title, description, icon, onClick }) => {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={onClick}>
      <CardContent className="p-4 flex flex-col items-center text-center">
        <div className="mb-2">
          {icon}
        </div>
        <h3 className="font-medium"><TranslatedText textKey={title} defaultText={title} /></h3>
        <p className="text-sm text-gray-500"><TranslatedText textKey={description} defaultText={description} /></p>
      </CardContent>
    </Card>
  );
};

export default LiveStreamPage;