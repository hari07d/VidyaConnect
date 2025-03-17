import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Landmark, Sun, Moon, Sunrise, Sunset, Quote } from "lucide-react";

const quotes = [
  "Managing a temple is serving the divine",
  "Leadership through spiritual wisdom",
  "Every task is sacred in temple service",
  "Harmony in administration, peace in devotion"
];

export default function AnimatedTempleWelcome() {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [greeting, setGreeting] = useState("");
  const [timeIcon, setTimeIcon] = useState(<Sun />);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 12 && hour < 17) {
      setGreeting("Namaskara, Good afternoon");
      setTimeIcon(<Sun />);
    } else if (hour >= 17 && hour < 20) {
      setGreeting("Namaskara, Good evening");
      setTimeIcon(<Sunset />);
    } else if (hour >= 20 || hour < 5) {
      setGreeting("Namaskara, Good night");
      setTimeIcon(<Moon />);
    } else {
      setGreeting("Namaskara, Good morning");
      setTimeIcon(<Sunrise />);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-3xl mx-auto mb-8">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100 rounded-lg"
        animate={{
          background: [
            "linear-gradient(to right bottom, rgb(255, 237, 213), rgb(254, 249, 195))",
            "linear-gradient(to right bottom, rgb(254, 249, 195), rgb(255, 237, 213))"
          ]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />

      {/* Content container */}
      <div className="relative p-8 overflow-hidden rounded-lg">
        {/* Temple icon animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20
          }}
          className="flex justify-center mb-6"
        >
          <Landmark className="w-16 h-16 text-orange-600" />
        </motion.div>

        {/* Greeting section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {timeIcon}
            </motion.div>
            <h2 className="text-3xl font-bold text-orange-900">
              {greeting}
            </h2>
          </div>
          <p className="text-lg text-orange-800">
            Welcome to Poornaprajna Vidyapeetha
          </p>
        </motion.div>

        {/* Animated quotes */}
        <div className="relative h-16 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute flex items-center gap-2 text-orange-700"
            >
              <Quote className="w-4 h-4" />
              <p className="italic">{quotes[currentQuote]}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Decorative elements */}
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 bg-orange-200 rounded-full opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-200 rounded-full opacity-20"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  );
}