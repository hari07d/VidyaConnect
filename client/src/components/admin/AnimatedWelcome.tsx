import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Sun, Moon, Sunrise, Sunset } from "lucide-react";
import { useTimeTheme } from "@/hooks/use-time-theme";

export default function AnimatedWelcome() {
  const [greeting, setGreeting] = useState("Good morning");
  const [timeIcon, setTimeIcon] = useState(<Sun />);
  const theme = useTimeTheme();

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 12 && hour < 17) {
      setGreeting("Good afternoon");
      setTimeIcon(<Sun />);
    } else if (hour >= 17 && hour < 20) {
      setGreeting("Good evening");
      setTimeIcon(<Sunset />);
    } else if (hour >= 20 || hour < 5) {
      setGreeting("Good night");
      setTimeIcon(<Moon />);
    } else {
      setGreeting("Good morning");
      setTimeIcon(<Sunrise />);
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={`relative overflow-hidden rounded-lg bg-gradient-to-br ${theme.gradient} p-8 mb-8`}
    >
      {/* Background decorative elements */}
      <motion.div
        variants={itemVariants}
        className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -mr-32 -mt-32 blur-3xl"
      />
      <motion.div
        variants={itemVariants}
        className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full -ml-24 -mb-24 blur-2xl"
      />

      <div className="relative z-10">
        <motion.div 
          variants={itemVariants}
          className="flex items-center gap-3 mb-4"
        >
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="text-white"
          >
            {timeIcon}
          </motion.div>
          <h2 className="text-4xl font-bold text-white">
            {greeting}
          </h2>
        </motion.div>

        <motion.p 
          variants={itemVariants}
          className="text-xl text-white/90 mb-6"
        >
          Welcome to your dashboard at Poornaprajna Vidyapeetha
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col gap-1"
        >
          <div className="text-sm text-white/80">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
          <div className="text-sm text-white/70">
            Your gateway to managing temple schedules, educational programs, and social activities
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}