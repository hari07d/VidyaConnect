import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import TranslatedText from '@/components/TranslatedText';
import PageHeader from '@/components/layout/PageHeader';
import { 
  Youtube, Radio, Video, Tv, Volume2, FileAudio, Smartphone,
  Clock, Calendar, ChevronRight, Circle, PlayCircle, Dices, 
  Music, Headphones
} from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

const LiveStreamPage: React.FC = () => {
  const [activeStream, setActiveStream] = useState('main');
  const { language } = useLanguage();

  // Function to render the active stream content
  const renderStreamContent = () => {
    switch (activeStream) {
      case 'main':
        return (
          <div className="aspect-video rounded-lg overflow-hidden bg-gray-800">
            <iframe 
              src="https://www.youtube.com/embed/live_stream?channel=UC5yo7SbPH-U8PSuhJMXF8xA" 
              className="w-full h-full" 
              frameBorder="0" 
              allowFullScreen
              title="Main Temple Live Stream"
            ></iframe>
          </div>
        );
      case 'radio':
        return (
          <div className="p-8 text-center bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
            <Radio className="w-16 h-16 text-orange-500 mx-auto mb-6" />
            <h3 className="text-xl font-semibold mb-4 text-amber-800">
              <TranslatedText textKey="templeRadioLive" defaultText="Temple Radio Live" />
            </h3>
            <audio
              controls
              className="w-full max-w-md mx-auto"
              autoPlay
            >
              <source src="https://example.com/temple-radio-stream.mp3" type="audio/mpeg" />
              <TranslatedText textKey="browserNotSupported" defaultText="Your browser does not support the audio element." />
            </audio>
          </div>
        );
      default:
        return (
          <div className="p-8 text-center bg-gray-100 rounded-lg">
            <TranslatedText textKey="selectStream" defaultText="Select a stream from the options below." />
          </div>
        );
    }
  };

  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 min-h-screen">
      {/* Top red-gold decorative bar */}
      <div className="h-6 bg-gradient-to-r from-red-600 to-yellow-500"></div>
      
      {/* Main content */}
      <div className="container mx-auto px-4 py-6">
        {/* Header with logo */}
        <div className="flex flex-col items-center justify-center mb-8">
          <h1 className="text-3xl font-bold text-amber-800 text-shadow-md text-center mb-2">
            <TranslatedText textKey="poornaprajnaChannel" defaultText="SRI POORNAPRAJNA" />
          </h1>
          <h2 className="text-2xl font-semibold text-amber-700 text-shadow-sm text-center mb-4">
            <TranslatedText textKey="bhaktiChannel" defaultText="BHAKTI CHANNEL" />
          </h2>
          <div className="h-1 w-48 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full mb-4"></div>
          <p className="text-center text-amber-700 max-w-2xl">
            <TranslatedText 
              textKey="channelDescription" 
              defaultText="Experience divine ceremonies, bhajans, and spiritual discourses live from Poornaprajna Vidyapeetha"
            />
          </p>
        </div>

        {/* Main content area with temple backdrop */}
        <div className="relative rounded-lg overflow-hidden bg-[url('/attached_assets/SVT8__24.12.17.jpg')] bg-cover bg-center">
          {/* Semi-transparent overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/60 to-amber-950/80"></div>
          
          <div className="relative z-10 p-6">
            {/* Central content with video player */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-10">
              {/* Deity on the left */}
              <div className="w-48 h-64 flex-shrink-0 relative rounded-lg overflow-hidden border-4 border-yellow-300 shadow-lg hidden md:block">
                <img 
                  src="/attached_assets/SK2__23.12.17.jpg"
                  alt="Lord Vishnu"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="text-white text-center font-medium text-shadow">
                    <TranslatedText textKey="lordVishnu" defaultText="Sri Vishnu" />
                  </p>
                </div>
              </div>
              
              {/* Central video player */}
              <div className="w-full max-w-2xl">
                <div className="bg-gradient-to-r from-yellow-600 to-amber-700 text-white py-2 px-4 rounded-t-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tv className="h-5 w-5" />
                    <h2 className="font-semibold text-lg text-shadow-md">
                      <TranslatedText textKey="liveNow" defaultText="LIVE NOW" />
                    </h2>
                  </div>
                  <div className="flex items-center gap-1 text-sm bg-white/20 px-2 py-1 rounded">
                    <Circle className="h-2 w-2 fill-red-500 text-red-500 animate-pulse" />
                    <span className="text-shadow-sm">
                      <TranslatedText textKey="live" defaultText="LIVE" />
                    </span>
                  </div>
                </div>
                <div className="aspect-video bg-black border-4 border-yellow-300 rounded-b-lg overflow-hidden">
                  {renderStreamContent()}
                </div>
              </div>
              
              {/* Deity on the right */}
              <div className="w-48 h-64 flex-shrink-0 relative rounded-lg overflow-hidden border-4 border-yellow-300 shadow-lg hidden md:block">
                <img 
                  src="/attached_assets/SK3__24.12.17.jpg"
                  alt="Sri Venkateswara"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="text-white text-center font-medium text-shadow">
                    <TranslatedText textKey="lordVenkateswara" defaultText="Sri Venkateswara" />
                  </p>
                </div>
              </div>
            </div>
            
            {/* Stream buttons in circular layout - SVBC style */}
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              <StreamButton 
                icon={<Youtube className="h-5 w-5" />}
                label={<TranslatedText textKey="ppvpChannel" defaultText="PPVP Channel" />}
                color="bg-gradient-to-br from-red-500 to-red-700"
                onClick={() => window.open('http://www.youtube.com/@ppvp_bangalore', '_blank')}
              />
              <StreamButton 
                icon={<Youtube className="h-5 w-5" />}
                label={<TranslatedText textKey="vishweshaVani" defaultText="VishweshaVani" />}
                color="bg-gradient-to-br from-blue-500 to-blue-700"
                onClick={() => window.open('http://www.youtube.com/@VishweshaVani', '_blank')}
              />
              <StreamButton 
                icon={<Headphones className="h-5 w-5" />}
                label={<TranslatedText textKey="templeRadio" defaultText="Temple Radio" />}
                color="bg-gradient-to-br from-green-500 to-green-700"
                onClick={() => setActiveStream('radio')}
              />
              <StreamButton 
                icon={<Video className="h-5 w-5" />}
                label={<TranslatedText textKey="allChannels" defaultText="All Channels" />}
                color="bg-gradient-to-br from-purple-500 to-purple-700"
                onClick={() => setActiveStream('main')}
              />
              <StreamButton 
                icon={<Music className="h-5 w-5" />}
                label={<TranslatedText textKey="bhajans" defaultText="Bhajans" />}
                color="bg-gradient-to-br from-amber-500 to-amber-700"
                onClick={() => window.open('https://www.youtube.com/playlist?list=PLSqNV6MRGZQCdQE4UpzOtkIwVG-DYxbKX', '_blank')}
              />
            </div>
            
            {/* Schedule panel with ornate styling */}
            <div className="max-w-4xl mx-auto">
              <div className="border-4 border-yellow-300 rounded-lg overflow-hidden shadow-lg bg-amber-50/90">
                <div className="bg-gradient-to-r from-yellow-600 to-amber-700 text-white py-3 px-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <h2 className="font-semibold text-lg text-shadow-md">
                    <TranslatedText textKey="liveStreamSchedule" defaultText="LIVE STREAM SCHEDULE" />
                  </h2>
                </div>
                <div className="p-4">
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
            </div>
            
            {/* Mobile app section */}
            <div className="mt-8 max-w-4xl mx-auto bg-white/80 border-4 border-yellow-300 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between">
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
                  className="bg-amber-600 text-white py-2 px-4 rounded text-sm font-medium hover:bg-amber-700 transition"
                >
                  <TranslatedText textKey="android" defaultText="Android" />
                </a>
                <a 
                  href="https://apps.apple.com/us/app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-amber-600 text-white py-2 px-4 rounded text-sm font-medium hover:bg-amber-700 transition"
                >
                  <TranslatedText textKey="ios" defaultText="iOS" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom information section */}
        <div className="mt-6 text-center text-amber-800 text-sm">
          <p>
            <TranslatedText textKey="copyright" defaultText="© 2025 Poornaprajna Vidyapeetha. All rights reserved." />
          </p>
          <p className="mt-1">
            <TranslatedText 
              textKey="contactInfo" 
              defaultText="For any assistance, please contact: info@poornaprajna.org" 
            />
          </p>
        </div>
      </div>
      
      {/* Bottom red-gold decorative bar */}
      <div className="h-6 bg-gradient-to-r from-red-600 to-yellow-500"></div>
    </div>
  );
};

// Helper component for circular stream buttons
const StreamButton: React.FC<{
  icon: React.ReactNode;
  label: React.ReactNode;
  color: string;
  onClick: () => void;
}> = ({ icon, label, color, onClick }) => {
  return (
    <div className="flex flex-col items-center">
      <button 
        onClick={onClick}
        className={`${color} w-16 h-16 rounded-full flex items-center justify-center text-white hover:shadow-lg transform hover:scale-105 transition-all border-2 border-yellow-300`}
      >
        {icon}
      </button>
      <span className="mt-2 text-white text-xs font-medium text-shadow text-center w-20">
        {label}
      </span>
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