import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function AnimatedWelcome() {
  const [greeting, setGreeting] = useState("Good morning");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 12 && hour < 17) {
      setGreeting("Good afternoon");
    } else if (hour >= 17) {
      setGreeting("Good evening");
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
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-background p-8 mb-8"
    >
      <motion.div
        variants={itemVariants}
        className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl"
      />
      <div className="relative z-10">
        <motion.h2 
          variants={itemVariants}
          className="text-4xl font-bold mb-2"
        >
          {greeting}
        </motion.h2>
        <motion.p 
          variants={itemVariants}
          className="text-xl text-muted-foreground mb-6"
        >
          Welcome to Poornaprajna Vidyapeetha Admin Dashboard
        </motion.p>
        <motion.div 
          variants={itemVariants}
          className="text-sm text-muted-foreground"
        >
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </motion.div>
      </div>
    </motion.div>
  );
}
