import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
}

export default function AnimatedText({ children, className = "" }: AnimatedTextProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={String(children)}
        initial={{ 
          opacity: 0,
          y: 10,
          filter: "blur(10px)",
          scale: 0.95
        }}
        animate={{ 
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          scale: 1
        }}
        exit={{ 
          opacity: 0,
          y: -10,
          filter: "blur(10px)",
          scale: 0.95
        }}
        transition={{ 
          duration: 0.3,
          ease: "easeInOut"
        }}
        className={className}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}
