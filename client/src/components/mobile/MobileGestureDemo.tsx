import { useState, useEffect } from 'react';
import { Smartphone, ArrowLeft, ArrowRight, Hand } from 'lucide-react';

export default function MobileGestureDemo() {
  const [showDemo, setShowDemo] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Show demo for first-time mobile users
    const hasSeenDemo = localStorage.getItem('mobileGestureDemoSeen');
    if (!hasSeenDemo && window.innerWidth < 768) {
      setShowDemo(true);
      setTimeout(() => {
        setShowDemo(false);
        localStorage.setItem('mobileGestureDemoSeen', 'true');
      }, 8000);
    }
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isMobile || !showDemo) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl p-6 max-w-sm mx-auto shadow-2xl">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full">
              <Smartphone className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Mobile Navigation
          </h3>
          
          <p className="text-gray-600 mb-6 text-sm">
            Navigate quickly using gestures:
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-1">
                <Hand size={16} className="text-orange-600" />
                <ArrowLeft size={16} className="text-orange-600" />
              </div>
              <span className="text-sm text-gray-700">Swipe right to go back</span>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-1">
                <Hand size={16} className="text-orange-600" />
                <ArrowRight size={16} className="text-orange-600" />
              </div>
              <span className="text-sm text-gray-700">Swipe left to go forward</span>
            </div>
          </div>
          
          <button
            onClick={() => setShowDemo(false)}
            className="mt-6 w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-3 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-amber-700 transition-all duration-200"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}