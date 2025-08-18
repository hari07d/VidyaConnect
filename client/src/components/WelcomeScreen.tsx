import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower, Sun, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
// Translation hook will be integrated later

interface SpiritualQuote {
  text: string;
  author: string;
  sanskrit?: string;
}

const spiritualQuotes: SpiritualQuote[] = [
  {
    text: "The mind is everything. What you think you become.",
    author: "Buddha",
    sanskrit: "मन एव मनुष्यानां कारणं बन्धमोक्षयोः"
  },
  {
    text: "You are not the body, you are not the mind, you are the eternal soul.",
    author: "Bhagavad Gita",
    sanskrit: "न त्वेवाहं जातु नासं न त्वं नेमे जनाधिपाः"
  },
  {
    text: "Peace comes from within. Do not seek it without.",
    author: "Buddha",
    sanskrit: "शान्तिः अन्तः आगच्छति"
  },
  {
    text: "The highest religion is to rise to universal brotherhood.",
    author: "Swami Vivekananda",
    sanskrit: "वसुधैव कुटुम्बकम्"
  },
  {
    text: "Truth is one, sages call it by many names.",
    author: "Rig Veda",
    sanskrit: "एकं सद् विप्रा बहुधा वदन्ति"
  },
  {
    text: "Be the change you wish to see in the world.",
    author: "Mahatma Gandhi",
    sanskrit: "स्वयं परिवर्तनस्य आदर्शो भव"
  }
];

const floatingIcons = [
  { Icon: Flower, delay: 0 },
  { Icon: Sun, delay: 1 },
  { Icon: Heart, delay: 2 },
  { Icon: Star, delay: 3 },
];

interface WelcomeScreenProps {
  onClose: () => void;
  show: boolean;
}

export default function WelcomeScreen({ onClose, show }: WelcomeScreenProps) {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [showQuote, setShowQuote] = useState(true);

  useEffect(() => {
    if (!show) return;

    const quoteInterval = setInterval(() => {
      setShowQuote(false);
      setTimeout(() => {
        setCurrentQuoteIndex((prev) => (prev + 1) % spiritualQuotes.length);
        setShowQuote(true);
      }, 500);
    }, 4000);

    return () => clearInterval(quoteInterval);
  }, [show]);

  const currentQuote = spiritualQuotes[currentQuoteIndex];

  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating Icons */}
      {floatingIcons.map(({ Icon, delay }, index) => (
        <motion.div
          key={index}
          initial={{ 
            opacity: 0, 
            scale: 0,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight 
          }}
          animate={{ 
            opacity: 0.2, 
            scale: 1,
            x: [
              Math.random() * window.innerWidth * 0.8,
              Math.random() * window.innerWidth * 0.8,
              Math.random() * window.innerWidth * 0.8
            ],
            y: [
              Math.random() * window.innerHeight * 0.8,
              Math.random() * window.innerHeight * 0.8,
              Math.random() * window.innerHeight * 0.8
            ]
          }}
          transition={{ 
            delay: delay * 0.5,
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          className="absolute pointer-events-none"
        >
          <Icon size={32} className="text-orange-400" />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        {/* Welcome Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
              className="bg-gradient-to-br from-orange-400 to-amber-400 p-6 rounded-full shadow-2xl"
            >
              <Flower size={48} className="text-white" />
            </motion.div>
          </div>
          
          <motion.h1 
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-4"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            Welcome
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-orange-700 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            श्री पेजावर अधोक्षज मठः
          </motion.p>
          
          <motion.p 
            className="text-lg text-gray-600 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            Poornaprajna Vidyapeetha
          </motion.p>
        </motion.div>

        {/* Quote Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8, duration: 1, ease: "easeOut" }}
          className="mb-12 min-h-[200px] flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {showQuote && (
              <motion.div
                key={currentQuoteIndex}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="text-center max-w-3xl"
              >
                {currentQuote.sanskrit && (
                  <motion.p 
                    className="text-2xl md:text-3xl font-sanskrit text-orange-800 mb-4 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    "{currentQuote.sanskrit}"
                  </motion.p>
                )}
                
                <motion.p 
                  className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed italic"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  "{currentQuote.text}"
                </motion.p>
                
                <motion.p 
                  className="text-lg text-orange-600 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  — {currentQuote.author}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Progress Indicators */}
        <motion.div 
          className="flex justify-center space-x-2 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          {spiritualQuotes.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentQuoteIndex 
                  ? 'bg-orange-500' 
                  : 'bg-orange-200'
              }`}
              animate={index === currentQuoteIndex ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.5 }}
            />
          ))}
        </motion.div>

        {/* Enter Button */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.8, duration: 1, ease: "easeOut" }}
        >
          <Button
            onClick={onClose}
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-12 py-4 text-lg font-semibold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <motion.span
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              Enter Sacred Space
            </motion.span>
          </Button>
        </motion.div>

        {/* Skip Option */}
        <motion.button
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 0.8 }}
          className="absolute top-8 right-8 text-orange-600 hover:text-orange-800 transition-colors duration-300 text-sm font-medium"
        >
          Skip Welcome
        </motion.button>
      </div>

      {/* Subtle Audio Wave Animation */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        <div className="flex space-x-1 items-end">
          {[...Array(7)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 bg-gradient-to-t from-orange-400 to-amber-400 rounded-full"
              animate={{
                height: [8, 20, 8],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.1,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        <motion.p 
          className="text-xs text-orange-500 mt-2 text-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Sacred Vibrations
        </motion.p>
      </motion.div>
    </motion.div>
  );
}