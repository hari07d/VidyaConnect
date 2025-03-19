import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface MorphingTextProps {
  children: ReactNode;
  className?: string;
}

export default function MorphingText({ children, className = "" }: MorphingTextProps) {
  const text = String(children);
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const letter = {
    hidden: { 
      opacity: 0,
      y: 20,
      rotate: -20,
      scale: 0.5,
      filter: "blur(10px)",
    },
    show: { 
      opacity: 1,
      y: 0,
      rotate: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      rotate: 20,
      scale: 0.5,
      filter: "blur(10px)",
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={text}
        variants={container}
        initial="hidden"
        animate="show"
        exit="exit"
        className={`flex overflow-hidden ${className}`}
      >
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={letter}
            className="inline-block origin-center relative whitespace-pre"
            style={{
              // Add custom styling for different scripts
              lineHeight: "1.5",
              fontFeatureSettings: "'ss01' on, 'ss02' on, 'ss03' on",
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
