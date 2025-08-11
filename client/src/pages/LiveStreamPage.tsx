import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import TranslatedText from '@/components/TranslatedText';
import PageHeader from '@/components/layout/PageHeader';
import { 
  Youtube, Radio, Video, Tv, Volume2, FileAudio, Smartphone,
  Clock, Calendar, ChevronRight, Circle, PlayCircle, Dices, 
  Music, Headphones, Sun, Moon, Star
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { LiveStreamSettings, LiveStreamChannel } from '@shared/schema';

// Icon mapping function
const getIconComponent = (iconName: string) => {
  const iconMap: Record<string, React.ComponentType<any>> = {
    youtube: Youtube,
    radio: Radio,
    video: Video,
    tv: Tv,
    volume2: Volume2,
    fileaudio: FileAudio,
    smartphone: Smartphone,
    music: Music,
    headphones: Headphones,
    calendar: Calendar,
    temple: Star, // Using Star for temple icon
    playcircle: PlayCircle,
  };
  return iconMap[iconName.toLowerCase()] || Video;
};

const LiveStreamPage: React.FC = () => {
  const [activeStream, setActiveStream] = useState('main');
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  // Fetch live stream settings and channels
  const { data: liveStreamSettings, isLoading: settingsLoading } = useQuery<LiveStreamSettings>({
    queryKey: ['/api/livestream/settings'],
  });

  const { data: liveStreamChannels, isLoading: channelsLoading } = useQuery<LiveStreamChannel[]>({
    queryKey: ['/api/livestream/channels', liveStreamSettings?.id],
    queryFn: () => liveStreamSettings ? 
      fetch(`/api/livestream/channels?settingsId=${liveStreamSettings.id}`).then(r => r.json()) : 
      Promise.resolve([]),
    enabled: !!liveStreamSettings?.id,
  });

  // Animation effect on page load
  useEffect(() => {
    setIsPageLoaded(true);
  }, []);

  // Function to render the active stream content
  const renderStreamContent = () => {
    if (settingsLoading) {
      return (
        <div className="aspect-video rounded-lg overflow-hidden bg-gray-800 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="animate-spin h-8 w-8 border-2 border-white border-t-transparent rounded-full mx-auto mb-2"></div>
            <p>Loading stream...</p>
          </div>
        </div>
      );
    }

    // Find the selected channel or use main
    const selectedChannel = liveStreamChannels?.find(channel => channel.id.toString() === activeStream) || 
                           liveStreamChannels?.[0];

    // Check if we have a specific live stream URL or use a working live stream
    const fallbackUrl = "https://www.youtube.com/embed/CdRt-_NaLX4";
    let streamUrl = selectedChannel?.url || liveStreamSettings?.mainChannelUrl || fallbackUrl;
    
    // If the URL contains placeholder text, use a working live stream instead
    if (streamUrl.includes('UCyour_channel_id')) {
      // Use a working live stream as example - users should replace with their actual channel
      streamUrl = "https://www.youtube.com/embed/CdRt-_NaLX4";
    }

    switch (activeStream) {
      case 'radio':
        return (
          <div className="p-8 text-center bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
            <Radio className="w-16 h-16 text-orange-500 mx-auto mb-6 animate-pulse" />
            <h3 className="text-xl font-semibold mb-4 text-amber-800">
              <TranslatedText textKey="templeRadioLive" defaultText="Temple Radio Live" />
            </h3>
            <div className="bg-white p-4 rounded-lg shadow-inner">
              <p className="text-amber-700 mb-2">
                <TranslatedText textKey="radioCurrentlyOffline" defaultText="Radio stream currently offline" />
              </p>
              <p className="text-sm text-amber-600">
                <TranslatedText textKey="radioScheduleInfo" defaultText="Please check back during scheduled broadcast times" />
              </p>
            </div>
          </div>
        );
      case 'main':
      default:
        return (
          <div className="aspect-video rounded-lg overflow-hidden bg-gray-800 relative">
            <iframe 
              src={streamUrl}
              className="w-full h-full" 
              frameBorder="0" 
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              title={selectedChannel?.name || liveStreamSettings?.title || "Temple Live Stream"}
              onLoad={() => console.log('Livestream iframe loaded successfully')}
              onError={(e) => {
                console.error('Live stream failed to load:', e);
              }}
            ></iframe>
            {/* Stream info overlay */}
            <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-2 rounded-lg text-sm backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <Circle className="w-3 h-3 text-red-500 fill-current animate-pulse" />
                <span><TranslatedText textKey="live" defaultText="LIVE" /></span>
              </div>
            </div>
            
            {/* Help overlay that appears on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 to-orange-900/20 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
              <div className="text-center text-white bg-black/70 p-6 rounded-lg backdrop-blur-sm">
                <Video className="w-12 h-12 mx-auto mb-4 opacity-75" />
                <h3 className="text-lg font-semibold mb-2">
                  <TranslatedText textKey="streamStatus" defaultText="Live Stream Status" />
                </h3>
                <p className="text-sm opacity-90 mb-3">
                  <TranslatedText textKey="liveStreamInfo" defaultText="If you see an error, the stream may be offline" />
                </p>
                <p className="text-xs opacity-75">
                  <TranslatedText textKey="streamNote" defaultText="Please try refreshing or check our backup channels below" />
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  // Temple decorative patterns - SVG elements
  const TemplateDecorative = () => (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30">
      <div className="absolute top-4 left-4">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 0L25 15H15L20 0Z" fill="#FFD700" />
          <path d="M20 40L15 25H25L20 40Z" fill="#FFD700" />
          <path d="M0 20L15 15V25L0 20Z" fill="#FFD700" />
          <path d="M40 20L25 25V15L40 20Z" fill="#FFD700" />
        </svg>
      </div>
      <div className="absolute top-4 right-4">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 0L25 15H15L20 0Z" fill="#FFD700" />
          <path d="M20 40L15 25H25L20 40Z" fill="#FFD700" />
          <path d="M0 20L15 15V25L0 20Z" fill="#FFD700" />
          <path d="M40 20L25 25V15L40 20Z" fill="#FFD700" />
        </svg>
      </div>
      <div className="absolute bottom-4 left-4">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 0L25 15H15L20 0Z" fill="#FFD700" />
          <path d="M20 40L15 25H25L20 40Z" fill="#FFD700" />
          <path d="M0 20L15 15V25L0 20Z" fill="#FFD700" />
          <path d="M40 20L25 25V15L40 20Z" fill="#FFD700" />
        </svg>
      </div>
      <div className="absolute bottom-4 right-4">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 0L25 15H15L20 0Z" fill="#FFD700" />
          <path d="M20 40L15 25H25L20 40Z" fill="#FFD700" />
          <path d="M0 20L15 15V25L0 20Z" fill="#FFD700" />
          <path d="M40 20L25 25V15L40 20Z" fill="#FFD700" />
        </svg>
      </div>
    </div>
  );

  return (
    <div className={`bg-gradient-to-r from-amber-50 to-orange-50 min-h-screen transition-opacity duration-1000 ${isPageLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Enhanced top decorative bar with flowing animation */}
      <div className="h-8 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 relative overflow-hidden">
        {/* Flowing light effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/3 animate-pulse opacity-60 transform -skew-x-12"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="w-full h-2 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCAwaDIwdjRIMHoiIGZpbGw9IiNGRkZGRkYyMCIvPjwvc3ZnPg==')]"></div>
        </div>
        {/* Subtle moving pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 py-6">
        {/* Header with logo and golden Om symbol */}
        <div className="flex flex-col items-center justify-center mb-8 animate-fadeIn">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg border-2 border-yellow-300">
              <span className="text-3xl md:text-4xl font-bold text-white text-shadow-lg">ॐ</span>
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-amber-800 text-shadow-md text-center mb-2 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            {liveStreamSettings?.headerTitle || <TranslatedText textKey="poornaprajnaChannel" defaultText="SRI POORNAPRAJNA" />}
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-amber-700 text-shadow-sm text-center mb-4 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
            {liveStreamSettings?.headerSubtitle || <TranslatedText textKey="bhaktiChannel" defaultText="BHAKTI CHANNEL" />}
          </h2>
          <div className="h-1 w-48 md:w-64 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full mb-4 animate-widthGrow"></div>
          <p className="text-center text-amber-700 max-w-2xl animate-fadeInUp" style={{animationDelay: '0.6s'}}>
            <TranslatedText 
              textKey="channelDescription" 
              defaultText="Experience divine ceremonies, bhajans, and spiritual discourses live from Poornaprajna Vidyapeetha"
            />
          </p>
        </div>

        {/* Main content area with temple backdrop */}
        <div className="relative rounded-lg overflow-hidden bg-[url('/attached_assets/SVT8__24.12.17.jpg')] bg-cover bg-center shadow-2xl border-4 border-yellow-400 animate-fadeIn" style={{animationDelay: '0.8s'}}>
          {/* Semi-transparent overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/60 to-amber-950/80"></div>

          {/* Decorative temple patterns */}
          <TemplateDecorative />

          {/* Small decorative elements - animated flickering lights */}
          <div className="absolute top-10 left-10 w-3 h-3 rounded-full bg-yellow-300 animate-flicker"></div>
          <div className="absolute top-20 right-10 w-2 h-2 rounded-full bg-yellow-300 animate-flicker" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-10 left-20 w-2 h-2 rounded-full bg-yellow-300 animate-flicker" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 right-20 w-3 h-3 rounded-full bg-yellow-300 animate-flicker" style={{animationDelay: '1.5s'}}></div>

          <div className="relative z-10 p-6 md:p-8">
            {/* Central content with video player and flanking deities */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-10">
              {/* Deity on the left with animated border glow */}
              <div className="w-32 md:w-48 h-48 md:h-64 flex-shrink-0 relative rounded-lg overflow-hidden border-4 border-yellow-300 shadow-lg hidden md:block animate-borderGlow">
                <img 
                  src="/attached_assets/SK2__23.12.17.jpg"
                  alt="Lord Vishnu"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent pt-8 pb-2">
                  <p className="text-white text-center font-medium text-shadow-lg">
                    <TranslatedText textKey="lordVishnu" defaultText="Sri Vishnu" />
                  </p>
                </div>
                {/* Decorative top element */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-yellow-300 z-10">
                  <Sun className="h-4 w-4 text-white" />
                </div>
              </div>

              {/* Central video player with ornate header */}
              <div className="w-full max-w-2xl animate-fadeInUp" style={{animationDelay: '1s'}}>
                {/* Ornate header */}
                <div className="relative">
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

                  {/* Decorative elements on the header */}
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-yellow-300 z-10">
                    <Star className="h-4 w-4 text-white" />
                  </div>
                </div>

                {/* Video container with special border and shadow effects */}
                <div className="aspect-video bg-black border-4 border-yellow-300 rounded-b-lg overflow-hidden shadow-[0_0_15px_rgba(255,215,0,0.3)] relative">
                  {/* Ornate corner decorations */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-yellow-500 rounded-tl-sm"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-yellow-500 rounded-tr-sm"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-yellow-500 rounded-bl-sm"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-yellow-500 rounded-br-sm"></div>

                  {renderStreamContent()}
                </div>

                {/* Backup content when stream is unavailable */}
                <div className="mt-4 bg-amber-50/80 border border-yellow-300 rounded-lg p-4">
                  <div className="text-center">
                    <h4 className="font-semibold text-amber-800 mb-2">
                      <TranslatedText textKey="streamNotAvailable" defaultText="Live Stream Currently Unavailable" />
                    </h4>
                    <p className="text-amber-700 text-sm mb-3">
                      <TranslatedText textKey="streamOfflineMessage" defaultText="The live stream may be offline or experiencing technical difficulties. Please try the following alternatives:" />
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => window.open('https://www.youtube.com/watch?v=3HxaNQJ5P54', '_blank')}
                        className="text-amber-700 border-amber-300 hover:bg-amber-100"
                      >
                        <Youtube className="h-4 w-4 mr-2" />
                        PPVP YouTube
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => window.open('https://www.youtube.com/watch?v=3HxaNQJ5P54', '_blank')}
                        className="text-amber-700 border-amber-300 hover:bg-amber-100"
                      >
                        <Youtube className="h-4 w-4 mr-2" />
                        VishweshaVani
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => window.location.reload()}
                        className="text-amber-700 border-amber-300 hover:bg-amber-100"
                      >
                        <Circle className="h-4 w-4 mr-2" />
                        Refresh
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Deity on the right with animated border glow */}
              <div className="w-32 md:w-48 h-48 md:h-64 flex-shrink-0 relative rounded-lg overflow-hidden border-4 border-yellow-300 shadow-lg hidden md:block animate-borderGlow" style={{animationDelay: '0.5s'}}>
                <img 
                  src="/attached_assets/SK3__24.12.17.jpg"
                  alt="Sri Venkateswara"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent pt-8 pb-2">
                  <p className="text-white text-center font-medium text-shadow-lg">
                    <TranslatedText textKey="lordVenkateswara" defaultText="Sri Venkateswara" />
                  </p>
                </div>
                {/* Decorative top element */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-yellow-300 z-10">
                  <Moon className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>

            {/* Dynamic Stream buttons based on live stream channels */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10 animate-fadeIn" style={{animationDelay: '1.2s'}}>
              {/* Show main stream button first */}
              <StreamButton 
                icon={<Video className="h-5 w-5" />}
                label="Main Stream"
                color="bg-gradient-to-br from-purple-500 to-purple-700"
                onClick={() => setActiveStream('main')}
                delay={0}
              />

              {/* Show dynamic channel buttons from database */}
              {liveStreamChannels?.filter(channel => channel.isActive).map((channel, index) => {
                const IconComponent = getIconComponent(channel.icon);
                return (
                  <StreamButton 
                    key={channel.id}
                    icon={<IconComponent className="h-5 w-5" />}
                    label={channel.name}
                    color={channel.color.startsWith('bg-') ? channel.color : `bg-gradient-to-br from-${channel.color}-500 to-${channel.color}-700`}
                    onClick={() => setActiveStream(channel.id.toString())}
                    delay={0.1 + index * 0.1}
                  />
                );
              })}

              {/* Always show radio button */}
              <StreamButton 
                icon={<Headphones className="h-5 w-5" />}
                label={<TranslatedText textKey="templeRadio" defaultText="Temple Radio" />}
                color="bg-gradient-to-br from-green-500 to-green-700"
                onClick={() => setActiveStream('radio')}
                delay={0.3}
              />

              {/* External links - keeping some popular ones */}
              <StreamButton 
                icon={<Youtube className="h-5 w-5" />}
                label={<TranslatedText textKey="ppvpChannel" defaultText="PPVP Channel" />}
                color="bg-gradient-to-br from-red-500 to-red-700"
                onClick={() => window.open('https://www.youtube.com/watch?v=3HxaNQJ5P54', '_blank')}
                delay={0.4}
              />
              <StreamButton 
                icon={<Youtube className="h-5 w-5" />}
                label={<TranslatedText textKey="vishweshaVani" defaultText="VishweshaVani" />}
                color="bg-gradient-to-br from-blue-500 to-blue-700"
                onClick={() => window.open('https://www.youtube.com/watch?v=3HxaNQJ5P54', '_blank')}
                delay={0.5}
              />
            </div>

            {/* Schedule panel with ornate styling */}
            <div className="max-w-4xl mx-auto animate-fadeInUp" style={{animationDelay: '1.4s'}}>
              <div className="border-4 border-yellow-300 rounded-lg overflow-hidden shadow-lg bg-amber-50/90 relative">
                {/* Ornate corner decorations - actual SVG elements */}
                <div className="absolute top-0 left-0 w-8 h-8">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0L32 0L16 16L0 0Z" fill="#FFD700" fillOpacity="0.3" />
                  </svg>
                </div>
                <div className="absolute top-0 right-0 w-8 h-8">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M32 0L0 0L16 16L32 0Z" fill="#FFD700" fillOpacity="0.3" />
                  </svg>
                </div>
                <div className="absolute bottom-0 left-0 w-8 h-8">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 32L32 32L16 16L0 32Z" fill="#FFD700" fillOpacity="0.3" />
                  </svg>
                </div>
                <div className="absolute bottom-0 right-0 w-8 h-8">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M32 32L0 32L16 16L32 32Z" fill="#FFD700" fillOpacity="0.3" />
                  </svg>
                </div>

                <div className="bg-gradient-to-r from-yellow-600 to-amber-700 text-white py-3 px-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <h2 className="font-semibold text-lg text-shadow-md">
                    <TranslatedText textKey="liveStreamSchedule" defaultText="LIVE STREAM SCHEDULE" />
                  </h2>
                </div>
                <div className="p-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI0Q5NzUwNjIwIi8+PC9zdmc+')]">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-amber-800 font-semibold">
                        <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center">
                          <Sun className="h-4 w-4 text-amber-600" />
                        </div>
                        <h3 className="text-base">
                          <TranslatedText textKey="morningSchedule" defaultText="Morning Schedule" />
                        </h3>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2 hover:bg-amber-100/50 p-1 rounded transition-colors">
                          <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                          <div className="flex justify-between w-full">
                            <span className="font-medium"><TranslatedText textKey="suprabhatam" defaultText="Suprabhatam" /></span>
                            <span className="text-slate-600">5:00 AM - 5:30 AM</span>
                          </div>
                        </li>
                        <li className="flex items-center gap-2 hover:bg-amber-100/50 p-1 rounded transition-colors">
                          <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                          <div className="flex justify-between w-full">
                            <span className="font-medium"><TranslatedText textKey="morningArchana" defaultText="Morning Archana" /></span>
                            <span className="text-slate-600">6:00 AM - 7:00 AM</span>
                          </div>
                        </li>
                        <li className="flex items-center gap-2 hover:bg-amber-100/50 p-1 rounded transition-colors">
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
                        <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center">
                          <Moon className="h-4 w-4 text-amber-600" />
                        </div>
                        <h3 className="text-base">
                          <TranslatedText textKey="eveningSchedule" defaultText="Evening Schedule" />
                        </h3>
                      </div>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2 hover:bg-amber-100/50 p-1 rounded transition-colors">
                          <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                          <div className="flex justify-between w-full">
                            <span className="font-medium"><TranslatedText textKey="eveningAarti" defaultText="Evening Aarti" /></span>
                            <span className="text-slate-600">6:30 PM - 7:00 PM</span>
                          </div>
                        </li>
                        <li className="flex items-center gap-2 hover:bg-amber-100/50 p-1 rounded transition-colors">
                          <ChevronRight className="h-4 w-4 text-amber-600 flex-shrink-0" />
                          <div className="flex justify-between w-full">
                            <span className="font-medium"><TranslatedText textKey="bhajanSession" defaultText="Bhajan Session" /></span>
                            <span className="text-slate-600">7:30 PM - 8:30 PM</span>
                          </div>
                        </li>
                        <li className="flex items-center gap-2 hover:bg-amber-100/50 p-1 rounded transition-colors">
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

            {/* Mobile app section with enhanced visuals */}
            <div className="mt-8 max-w-4xl mx-auto bg-white/80 border-4 border-yellow-300 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between shadow-lg animate-fadeInUp" style={{animationDelay: '1.6s'}}>
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md">
                  <Smartphone className="h-6 w-6 text-white" />
                </div>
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
                  className="bg-gradient-to-r from-amber-500 to-amber-700 text-white py-2 px-4 rounded text-sm font-medium hover:shadow-lg hover:-translate-y-1 transition-all border border-yellow-400"
                >
                  <TranslatedText textKey="android" defaultText="Android" />
                </a>
                <a 
                  href="https://apps.apple.com/us/app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-amber-500 to-amber-700 text-white py-2 px-4 rounded text-sm font-medium hover:shadow-lg hover:-translate-y-1 transition-all border border-yellow-400"
                >
                  <TranslatedText textKey="ios" defaultText="iOS" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom information section with temple-themed styling */}
        <div className="mt-6 text-center text-amber-800 text-sm animate-fadeIn" style={{animationDelay: '1.8s'}}>
          <div className="h-0.5 w-32 md:w-48 mx-auto bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full mb-4"></div>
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

      {/* Bottom red-gold decorative bar with pattern - SVBC style */}
      <div className="h-8 bg-gradient-to-r from-red-600 to-yellow-500 relative overflow-hidden mt-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full h-2 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCAwaDIwdjRIMHoiIGZpbGw9IiNGRkZGRkYyMCIvPjwvc3ZnPg==')]"></div>
        </div>
      </div>
    </div>
  );
};

// Enhanced helper component for circular stream buttons
const StreamButton: React.FC<{
  icon: React.ReactNode;
  label: React.ReactNode;
  color: string;
  onClick: () => void;
  delay: number;
}> = ({ icon, label, color, onClick, delay }) => {
  return (
    <div className="flex flex-col items-center animate-fadeInUp" style={{animationDelay: `${delay}s`}}>
      <button 
        onClick={onClick}
        className={`${color} w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white hover:shadow-lg transform hover:scale-110 transition-all border-2 border-yellow-300 relative overflow-hidden group`}
      >
        {/* Animated shine effect */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shine"></div>
        <div className="relative z-10">
          {icon}
        </div>
      </button>
      <span className="mt-2 text-white text-xs font-medium text-shadow-md text-center w-20">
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