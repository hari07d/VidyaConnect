import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import TranslatedText from '@/components/TranslatedText';
import PageHeader from '@/components/layout/PageHeader';
import { 
  Youtube, Radio, Video, Tv, Volume2, FileAudio, Smartphone,
  Clock, Calendar, ChevronRight, Circle, PlayCircle
} from 'lucide-react';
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
    <div className="container mx-auto px-4 py-6">
      <PageHeader
        title={<TranslatedText textKey="liveStreaming" defaultText="Temple Live Streaming" />}
        description={<TranslatedText textKey="liveStreamDescription" defaultText="Experience temple ceremonies and events live" />}
        icon={<Tv className="h-8 w-8 text-primary" />}
      />

      {/* SVBC-style layout with two columns: deity images gallery and stream content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* Left column - Deity images with ornate borders */}
        <div className="lg:col-span-4 space-y-4">
          <div className="border-4 rounded-lg border-orange-200 bg-gradient-to-b from-orange-50 to-amber-50 p-1 shadow-md">
            <div className="text-center py-2 mb-2 bg-orange-100 rounded font-semibold text-amber-800">
              <TranslatedText textKey="deityDarshan" defaultText="Deity Darshan" />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-[2/3]">
              <img 
                src="/attached_assets/SK2__23.12.17.jpg" 
                alt="Lord Vishnu Deity" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent">
                <div className="absolute bottom-2 left-0 right-0 text-center text-white text-shadow font-medium">
                  <TranslatedText textKey="lordVishnu" defaultText="Sri Vishnu" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-4 rounded-lg border-orange-200 bg-gradient-to-b from-orange-50 to-amber-50 p-1 shadow-md">
            <div className="relative overflow-hidden rounded-lg aspect-[2/3]">
              <img 
                src="/attached_assets/SK3__24.12.17.jpg" 
                alt="Lord Venkateswara Deity" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent">
                <div className="absolute bottom-2 left-0 right-0 text-center text-white text-shadow font-medium">
                  <TranslatedText textKey="lordVenkateswara" defaultText="Sri Venkateswara" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-4 rounded-lg border-orange-200 bg-gradient-to-b from-orange-50 to-amber-50 p-1 shadow-md">
            <div className="relative overflow-hidden rounded-lg aspect-[2/3]">
              <img 
                src="/attached_assets/SVT8__24.12.17.jpg" 
                alt="Temple Archana" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent">
                <div className="absolute bottom-2 left-0 right-0 text-center text-white text-shadow font-medium">
                  <TranslatedText textKey="templeArchana" defaultText="Temple Archana" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Video player and schedule */}
        <div className="lg:col-span-8 space-y-4">
          {/* Video player with ornate header */}
          <div className="border-2 border-orange-200 rounded-lg overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 px-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tv className="h-5 w-5" />
                <h2 className="font-semibold text-lg text-shadow-sm">
                  <TranslatedText textKey="liveNow" defaultText="Live Now" />
                </h2>
              </div>
              <div className="flex items-center gap-1 text-sm bg-white/20 px-2 py-1 rounded">
                <Circle className="h-2 w-2 fill-red-500 text-red-500 animate-pulse" />
                <span><TranslatedText textKey="live" defaultText="LIVE" /></span>
              </div>
            </div>
            <div className="aspect-video">
              {renderStreamContent()}
            </div>
          </div>

          {/* Channel buttons row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <a 
              href="http://www.youtube.com/@ppvp_bangalore" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-red-500 to-red-700 text-white py-2 px-3 rounded-md hover:shadow-lg transition flex items-center justify-center gap-2"
            >
              <Youtube className="h-4 w-4" />
              <span className="font-medium text-sm text-shadow-sm">
                <TranslatedText textKey="ppvpChannel" defaultText="PPVP Channel" />
              </span>
            </a>
            <a
              href="http://www.youtube.com/@VishweshaVani" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-blue-500 to-blue-700 text-white py-2 px-3 rounded-md hover:shadow-lg transition flex items-center justify-center gap-2"
            >
              <Youtube className="h-4 w-4" />
              <span className="font-medium text-sm text-shadow-sm">
                <TranslatedText textKey="vishweshaVani" defaultText="VishweshaVani" />
              </span>
            </a>
            <Button 
              onClick={() => setActiveStream('radio')}
              className="bg-gradient-to-br from-green-500 to-green-700 text-white py-2 px-3 rounded-md hover:shadow-lg transition flex items-center justify-center gap-2"
            >
              <Volume2 className="h-4 w-4" />
              <span className="font-medium text-sm text-shadow-sm">
                <TranslatedText textKey="templeRadio" defaultText="Temple Radio" />
              </span>
            </Button>
            <Button 
              className="bg-gradient-to-br from-purple-500 to-purple-700 text-white py-2 px-3 rounded-md hover:shadow-lg transition flex items-center justify-center gap-2"
              onClick={() => setActiveStream('main')}
            >
              <PlayCircle className="h-4 w-4" />
              <span className="font-medium text-sm text-shadow-sm">
                <TranslatedText textKey="allChannels" defaultText="All Channels" />
              </span>
            </Button>
          </div>

          {/* Schedule panel with ornate styling */}
          <div className="border-2 border-orange-200 rounded-lg overflow-hidden shadow-md">
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 px-4 flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <h2 className="font-semibold text-lg text-shadow-sm">
                <TranslatedText textKey="liveStreamSchedule" defaultText="Live Stream Schedule" />
              </h2>
            </div>
            <div className="p-4 bg-gradient-to-b from-orange-50 to-amber-50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-amber-800 font-semibold">
                    <Clock className="h-4 w-4" />
                    <h3 className="text-base">
                      <TranslatedText textKey="morningSchedule" defaultText="Morning Schedule" />
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                      <div className="flex justify-between w-full">
                        <span className="font-medium"><TranslatedText textKey="suprabhatam" defaultText="Suprabhatam" /></span>
                        <span className="text-slate-600">5:00 AM - 5:30 AM</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                      <div className="flex justify-between w-full">
                        <span className="font-medium"><TranslatedText textKey="morningArchana" defaultText="Morning Archana" /></span>
                        <span className="text-slate-600">6:00 AM - 7:00 AM</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                      <div className="flex justify-between w-full">
                        <span className="font-medium"><TranslatedText textKey="vishnuSahasranamam" defaultText="Vishnu Sahasranamam" /></span>
                        <span className="text-slate-600">8:00 AM - 9:00 AM</span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-amber-800 font-semibold">
                    <Clock className="h-4 w-4" />
                    <h3 className="text-base">
                      <TranslatedText textKey="eveningSchedule" defaultText="Evening Schedule" />
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                      <div className="flex justify-between w-full">
                        <span className="font-medium"><TranslatedText textKey="eveningAarti" defaultText="Evening Aarti" /></span>
                        <span className="text-slate-600">6:30 PM - 7:00 PM</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                      <div className="flex justify-between w-full">
                        <span className="font-medium"><TranslatedText textKey="bhajanSession" defaultText="Bhajan Session" /></span>
                        <span className="text-slate-600">7:30 PM - 8:30 PM</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                      <div className="flex justify-between w-full">
                        <span className="font-medium"><TranslatedText textKey="nightArchana" defaultText="Night Archana" /></span>
                        <span className="text-slate-600">9:00 PM - 9:30 PM</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile app section */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <Smartphone className="h-10 w-10 text-amber-600" />
              <div>
                <h3 className="font-semibold text-amber-800">
                  <TranslatedText textKey="mobileApp" defaultText="Mobile App" />
                </h3>
                <p className="text-sm text-gray-600">
                  <TranslatedText textKey="downloadApp" defaultText="Download our mobile application" />
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <a 
                href="https://play.google.com/store/apps" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-black text-white py-2 px-4 rounded text-sm font-medium hover:bg-gray-800 transition"
              >
                <TranslatedText textKey="android" defaultText="Android" />
              </a>
              <a 
                href="https://apps.apple.com/us/app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-black text-white py-2 px-4 rounded text-sm font-medium hover:bg-gray-800 transition"
              >
                <TranslatedText textKey="ios" defaultText="iOS" />
              </a>
            </div>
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