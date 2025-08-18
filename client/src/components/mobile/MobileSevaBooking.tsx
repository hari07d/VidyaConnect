import { useState, useEffect } from 'react';
import { Heart, Calendar, DollarSign, User, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MobileSevaBooking() {
  const [expandedSeva, setExpandedSeva] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const sevas = [
    {
      id: '1',
      name: 'Abhisheka Seva',
      price: 'Rs. 501',
      duration: '30 mins',
      description: 'Sacred bathing ritual with holy water, milk, and flowers',
      availability: 'Available today'
    },
    {
      id: '2', 
      name: 'Aarti Seva',
      price: 'Rs. 251',
      duration: '15 mins',
      description: 'Traditional lamp offering ceremony with devotional songs',
      availability: 'Next available: Tomorrow 6 AM'
    },
    {
      id: '3',
      name: 'Archana Seva', 
      price: 'Rs. 101',
      duration: '10 mins',
      description: 'Personalized prayer with your name and gotra chanting',
      availability: 'Available now'
    }
  ];

  if (!isMobile) return null;

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="h-6 w-6 text-red-500" />
        <h2 className="text-xl font-bold text-gray-900">Book Seva</h2>
      </div>

      {sevas.map((seva) => (
        <Card key={seva.id} className="gesture-card">
          <CardHeader 
            className="cursor-pointer touch-feedback"
            onClick={() => setExpandedSeva(expandedSeva === seva.id ? null : seva.id)}
          >
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">{seva.name}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                  <span className="flex items-center gap-1">
                    <DollarSign size={14} />
                    {seva.price}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {seva.duration}
                  </span>
                </div>
              </div>
              {expandedSeva === seva.id ? 
                <ChevronUp className="h-5 w-5 text-gray-400" /> : 
                <ChevronDown className="h-5 w-5 text-gray-400" />
              }
            </div>
          </CardHeader>

          {expandedSeva === seva.id && (
            <CardContent className="pt-0">
              <p className="text-gray-700 mb-3">{seva.description}</p>
              <div className="mb-4">
                <span className="text-sm font-medium text-green-600">{seva.availability}</span>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => {/* Handle more info */}}
                >
                  More Info
                </Button>
                <Button 
                  className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white"
                  onClick={() => {/* Handle booking */}}
                >
                  Book Now
                </Button>
              </div>
            </CardContent>
          )}
        </Card>
      ))}

      <div className="mt-6 p-4 bg-gradient-to-r from-orange-100 to-amber-100 rounded-xl">
        <div className="flex items-center gap-2 mb-2">
          <User className="h-5 w-5 text-orange-600" />
          <span className="font-medium text-orange-900">Quick Tip</span>
        </div>
        <p className="text-sm text-orange-800">
          Swipe left or right to quickly navigate between different sections of the app.
        </p>
      </div>
    </div>
  );
}