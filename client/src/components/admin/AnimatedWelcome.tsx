import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Clock, Activity, ChevronRight } from "lucide-react";

export default function AnimatedWelcome() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Animate progress on mount
    setProgress(100);

    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 20
      }
    }
  };

  const progressVariants = {
    empty: { width: "0%" },
    full: { 
      width: "100%",
      transition: { duration: 1.5, ease: "easeOut" }
    }
  };

  const pulseVariants = {
    initial: { scale: 1 },
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl bg-card p-6 shadow-lg">
      {/* Animated progress bar */}
      <motion.div
        initial="empty"
        animate="full"
        variants={progressVariants}
        className="absolute top-0 left-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-primary"
      />

      <div className="space-y-6">
        {/* Welcome message */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideVariants}
          className="flex items-center justify-between"
        >
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">
              Welcome back, Admin
            </h2>
            <p className="text-sm text-muted-foreground">
              {currentTime.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
          <motion.div
            variants={pulseVariants}
            initial="initial"
            animate="pulse"
            className="p-3 rounded-full bg-primary/10"
          >
            <Clock className="h-5 w-5 text-primary" />
          </motion.div>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            { label: "Temple Schedules", value: "Active" },
            { label: "Educational Programs", value: "Running" },
            { label: "Social Activities", value: "Ongoing" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 p-3 rounded-lg bg-muted/50"
            >
              <Activity className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm font-medium">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick action */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideVariants}
          className="flex items-center justify-between p-4 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group"
        >
          <div className="space-y-1">
            <h3 className="font-medium">Start Managing</h3>
            <p className="text-sm text-muted-foreground">
              Update schedules, programs, and activities
            </p>
          </div>
          <ChevronRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
        </motion.div>
      </div>
    </div>
  );
}