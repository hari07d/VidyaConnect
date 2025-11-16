import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  Home, 
  Users, 
  User,
  Heart, 
  DollarSign, 
  Calendar, 
  Video, 
  Image, 
  Settings,
  Menu,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useGestureNavigation } from '@/hooks/useGestureNavigation';

const navigationItems = [
  { path: '/', icon: Home, label: 'Home', color: 'text-orange-600' },
  { path: '/my-profile', icon: User, label: 'My Profile', color: 'text-blue-600' },
  { path: '/sevas', icon: Heart, label: 'Sevas', color: 'text-red-600' },
  { path: '/donations', icon: DollarSign, label: 'Donations', color: 'text-green-600' },
  { path: '/events', icon: Calendar, label: 'Events', color: 'text-purple-600' },
  { path: '/live-stream', icon: Video, label: 'Live Stream', color: 'text-pink-600' },
  { path: '/gallery', icon: Image, label: 'Gallery', color: 'text-indigo-600' },
  { path: '/admin', icon: Settings, label: 'Admin', color: 'text-gray-600' }
];

export default function MobileNavigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // Configure gesture navigation - only enabled on home page
  const { isGesturing, currentRouteIndex, totalRoutes } = useGestureNavigation({
    swipeThreshold: 100, // Increased threshold for less sensitivity
    velocityThreshold: 0.4, // Adjusted velocity for better control
    enableSwipeBack: true,
    enableSwipeForward: true,
    enabledPaths: ['/'], // Only enable on home page
    disabled: false // Set to true to disable completely
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const currentItem = navigationItems.find(item => 
    location === item.path || location.startsWith(item.path)
  );

  if (!isMobile) return null;

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md hover:bg-white/20 transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="flex items-center gap-2">
            {currentItem && (
              <>
                <currentItem.icon size={20} />
                <span className="font-medium">{currentItem.label}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1">
            <div className="text-xs opacity-75">
              {currentRouteIndex + 1}/{totalRoutes}
            </div>
          </div>
        </div>

        {/* Gesture Indicator */}
        {isGesturing && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
            <div className="h-full bg-white/60 animate-pulse"></div>
          </div>
        )}
      </div>

      {/* Mobile Side Menu */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-40 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 text-white p-6">
          <h2 className="text-xl font-bold">Navigation</h2>
          <p className="text-sm opacity-90 mt-1">Swipe left/right to navigate</p>
        </div>
        
        <nav className="p-4">
          <div className="space-y-2">
            {navigationItems.map((item, index) => {
              const IconComponent = item.icon;
              const isActive = location === item.path || location.startsWith(item.path);
              
              return (
                <Link key={item.path} href={item.path}>
                  <div
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? 'bg-gradient-to-r from-orange-100 to-amber-100 border-l-4 border-orange-500 shadow-sm' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <IconComponent 
                      size={20} 
                      className={isActive ? 'text-orange-600' : item.color}
                    />
                    <span className={`font-medium ${isActive ? 'text-orange-900' : 'text-gray-700'}`}>
                      {item.label}
                    </span>
                    {isActive && (
                      <div className="ml-auto w-2 h-2 bg-orange-500 rounded-full"></div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Gesture Instructions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 border-t">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 text-sm text-gray-600 mb-2">
              <div className="flex items-center gap-1">
                <ChevronLeft size={16} />
                <span>Swipe Right</span>
              </div>
              <div className="w-px h-4 bg-gray-300"></div>
              <div className="flex items-center gap-1">
                <span>Swipe Left</span>
                <ChevronRight size={16} />
              </div>
            </div>
            <p className="text-xs text-gray-500">Quick navigation between sections</p>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isMobileMenuOpen && isMobile && (
        <div 
          className="fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Bottom Navigation Dots - only show on mobile */}
      {isMobile && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
          {navigationItems.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentRouteIndex 
                  ? 'bg-orange-500 w-6' 
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        </div>
      )}

      {/* Mobile-specific spacing for content - only affects mobile screens */}
      {isMobile && <div className="h-16"></div>}
    </>
  );
}