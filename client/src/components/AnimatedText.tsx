import { motion, AnimatePresence, Variants } from "framer-motion";
import { ReactNode, useRef, useEffect, useState } from "react";
import { useLanguage } from "@/hooks/use-language";

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  type?: "fade" | "slideUp" | "letterReveal" | "ripple" | "sweepRight";
  staggerChildren?: boolean;
  ease?: "easeInOut" | "easeOut" | "easeIn" | "anticipate" | "bounce";
  duration?: number;
}

export default function AnimatedText({ 
  children, 
  className = "", 
  type = "fade", 
  staggerChildren = false,
  ease = "easeInOut",
  duration = 0.5
}: AnimatedTextProps) {
  const { currentLanguage } = useLanguage();
  const [contentHeight, setContentHeight] = useState<number | null>(null);
  const contentRef = useRef<HTMLSpanElement>(null);
  const text = String(children);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.offsetHeight);
    }
  }, [children]);

  const fadeVariants: Variants = {
    initial: { 
      opacity: 0,
      y: 10,
      filter: "blur(10px)",
      scale: 0.95
    },
    animate: { 
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration,
        ease
      }
    },
    exit: { 
      opacity: 0,
      y: -10,
      filter: "blur(10px)",
      scale: 0.95,
      transition: {
        duration: duration * 0.7,
        ease
      }
    }
  };

  const slideUpVariants: Variants = {
    initial: { 
      y: 30,
      opacity: 0
    },
    animate: { 
      y: 0,
      opacity: 1,
      transition: {
        duration,
        ease
      }
    },
    exit: { 
      y: -30,
      opacity: 0,
      transition: {
        duration: duration * 0.7,
        ease
      }
    }
  };

  const sweepRightVariants: Variants = {
    initial: { 
      opacity: 0,
      x: -20,
      filter: "blur(8px)"
    },
    animate: { 
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration,
        ease
      }
    },
    exit: { 
      opacity: 0,
      x: 20,
      filter: "blur(8px)",
      transition: {
        duration: duration * 0.7,
        ease
      }
    }
  };

  const rippleVariants: Variants = {
    initial: { 
      opacity: 0,
      scale: 0.8,
      filter: "blur(5px)"
    },
    animate: { 
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 20
      }
    },
    exit: { 
      opacity: 0,
      scale: 1.2,
      filter: "blur(5px)",
      transition: {
        duration: duration * 0.6,
        ease: "easeOut"
      }
    }
  };

  // For staggered letter animation
  const letterVariants: Variants = {
    initial: { 
      opacity: 0,
      y: 15
    },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.4
      }
    }),
    exit: {
      opacity: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  // Choose which animation variant to use
  let selectedVariant: Variants;
  switch (type) {
    case "slideUp":
      selectedVariant = slideUpVariants;
      break;
    case "ripple":
      selectedVariant = rippleVariants;
      break;
    case "sweepRight":
      selectedVariant = sweepRightVariants;
      break;
    case "letterReveal":
      // For letter reveal we'll use the containerVariant
      selectedVariant = fadeVariants; // Just a placeholder for the container
      break;
    default:
      selectedVariant = fadeVariants;
  }
  
  return (
    <div 
      className="relative overflow-hidden"
      style={{ height: contentHeight ? `${contentHeight}px` : "auto" }}
    >
      <AnimatePresence mode="wait">
        {type === "letterReveal" && staggerChildren ? (
          <motion.span
            key={`${currentLanguage}-${text}`}
            className={className}
            initial="initial"
            animate="animate"
            exit="exit"
            ref={contentRef}
          >
            {text.split("").map((char, i) => (
              <motion.span
                key={`${i}-${char}`}
                custom={i}
                variants={letterVariants}
                style={{ 
                  display: "inline-block", 
                  whiteSpace: char === " " ? "pre" : "normal"
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        ) : (
          <motion.span
            key={`${currentLanguage}-${text}`}
            variants={selectedVariant}
            initial="initial"
            animate="animate"
            exit="exit"
            className={className}
            ref={contentRef}
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
