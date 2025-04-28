import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        kannada: ['Noto Sans Kannada', 'system-ui', 'sans-serif'],
        telugu: ['Noto Sans Telugu', 'system-ui', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'system-ui', 'sans-serif'],
        hindi: ['Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        sanskrit: ['Noto Sans Devanagari', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float-clouds": {
          "0%, 100%": { transform: "translateX(0%)" },
          "50%": { transform: "translateX(100%)" }
        },
        "float-clouds-reverse": {
          "0%, 100%": { transform: "translateX(0%)" },
          "50%": { transform: "translateX(-100%)" }
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.1" },
          "50%": { opacity: "0.3" }
        },
        "rays-rotate": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "border-glow": {
          "0%, 100%": { boxShadow: "0 0 5px rgba(255, 215, 0, 0.2)" },
          "50%": { boxShadow: "0 0 15px rgba(255, 215, 0, 0.6)" }
        },
        "flicker": {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "0.8" }
        },
        "shine": {
          "100%": { transform: "translateX(100%)" }
        },
        "width-grow": {
          "0%": { width: "0" },
          "100%": { width: "100%" }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "clouds-slow": "float-clouds 30s linear infinite",
        "clouds-slower": "float-clouds-reverse 45s linear infinite",
        "clouds-slowest": "float-clouds 60s linear infinite",
        "glow-slow": "glow-pulse 4s ease-in-out infinite",
        "rays-slow": "rays-rotate 60s linear infinite",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "fadeIn": "fade-in 1s ease-out forwards",
        "fadeInUp": "fade-in-up 0.8s ease-out forwards",
        "borderGlow": "border-glow 3s ease-in-out infinite",
        "flicker": "flicker 3s ease-in-out infinite",
        "shine": "shine 1s forwards linear",
        "widthGrow": "width-grow 1.5s ease-out forwards"
      },
      boxShadow: {
        'glow': '0 0 15px rgba(255, 255, 255, 0.3)',
        'inner-glow': 'inset 0 0 20px rgba(255, 255, 255, 0.2)',
      },
      textShadow: {
        DEFAULT: '0 2px 4px rgba(0, 0, 0, 0.5)',
      },
      scale: {
        '102': '1.02',
      },
      backgroundImage: {
        'rays-light': 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(255,255,255,0.1) 90deg, transparent 180deg)',
      }
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;