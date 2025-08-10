import React, { useState } from 'react';
import { SpiritualMoodSelector } from '@/components/mood-music/SpiritualMoodSelector';
import { MoodMusicPlayer } from '@/components/mood-music/MoodMusicPlayer';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Music, 
  Heart, 
  Volume2, 
  Settings, 
  Info,
  BookOpen,
  Headphones,
  Sparkles
} from 'lucide-react';

export function MoodMusicPage() {
  const [activeTab, setActiveTab] = useState('selector');
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Music size={32} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold">
                Spiritual Music
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed">
              Discover sacred sounds for every spiritual mood. Let divine melodies 
              guide your journey towards inner peace and enlightenment.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Heart size={14} className="mr-2" />
                8 Sacred Moods
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Volume2 size={14} className="mr-2" />
                Curated Collection
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Sparkles size={14} className="mr-2" />
                Cultural Context
              </Badge>
            </div>
            <Button 
              variant="secondary"
              onClick={() => setShowGuide(!showGuide)}
              className="mt-4"
            >
              <Info size={18} className="mr-2" />
              {showGuide ? 'Hide Guide' : 'Show Usage Guide'}
            </Button>
          </div>
        </div>
      </div>

      {/* Usage Guide */}
      {showGuide && (
        <div className="bg-white border-b border-orange-200">
          <div className="container mx-auto px-4 py-8">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <BookOpen size={24} className="text-orange-500" />
                  <h2 className="text-2xl font-bold text-gray-800">
                    How to Use Spiritual Music
                  </h2>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                      <Music size={20} className="mr-2 text-orange-500" />
                      Getting Started
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Choose a spiritual mood that matches your current intention or practice</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Each mood contains carefully selected tracks with cultural significance</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Click on any mood card to instantly load its playlist</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Use the player tab to control playback and explore tracks</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                      <Headphones size={20} className="mr-2 text-orange-500" />
                      Best Practices
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Create a quiet, sacred space for listening</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Read the cultural context to deepen your understanding</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Use headphones for an immersive experience</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Allow the music to guide your meditation or prayer</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
            <TabsTrigger 
              value="selector" 
              className="flex items-center space-x-2"
            >
              <Settings size={18} />
              <span>Select Mood</span>
            </TabsTrigger>
            <TabsTrigger 
              value="player" 
              className="flex items-center space-x-2"
            >
              <Music size={18} />
              <span>Music Player</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="selector" className="focus-visible:outline-none">
            <SpiritualMoodSelector />
          </TabsContent>

          <TabsContent value="player" className="focus-visible:outline-none">
            <div className="flex justify-center">
              <MoodMusicPlayer />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer Information */}
      <div className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">
              Sacred Sound Healing
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Each track in our collection has been selected for its spiritual significance 
              and healing properties. The power of sound in spiritual practice has been 
              recognized across traditions for millennia.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span>🕉️ Vedic Chants</span>
              <span>🎵 Devotional Bhajans</span>
              <span>🔔 Tibetan Bowls</span>
              <span>🎼 Sacred Mantras</span>
              <span>🌿 Nature Sounds</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MoodMusicPage;