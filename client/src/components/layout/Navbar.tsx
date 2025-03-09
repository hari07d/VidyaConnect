import { Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  LogIn,
  History,
} from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div 
        className="relative w-full"
        style={{
          backgroundImage: "url('attached_assets/Screenshot (292).png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "140px",
          width: "100%"
        }}
      >
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-purple-900/80"></div>

        {/* Content */}
        <div className="container py-4 flex justify-between items-center relative h-full">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="flex items-center gap-2">
                <svg
                  viewBox="0 0 36 36"
                  className="h-8 w-8 md:h-10 md:w-10 text-white transition-transform group-hover:scale-110"
                  fill="currentColor"
                >
                  <path d="M18,0 C27.9411255,0 36,8.0588745 36,18 C36,27.9411255 27.9411255,36 18,36 C8.0588745,36 0,27.9411255 0,18 C0,8.0588745 8.0588745,0 18,0 Z M18,2 C9.163444,2 2,9.163444 2,18 C2,26.836556 9.163444,34 18,34 C26.836556,34 34,26.836556 34,18 C34,9.163444 26.836556,2 18,2 Z M24.9950771,15.8830717 C24.9983921,15.9219455 25,15.9611111 25,16 C25,17.6568542 23.6568542,19 22,19 C20.3431458,19 19,17.6568542 19,16 C19,14.3431458 20.3431458,13 22,13 C22.0388889,13 22.0780545,13.0016079 22.1169283,13.0049229 C20.9500923,11.7704118 19.0655589,11 17,11 C12.581722,11 9,14.581722 9,19 C9,23.418278 12.581722,27 17,27 C21.418278,27 25,23.418278 25,19 C25,17.9344411 24.7295882,16.9500923 24.9950771,15.8830717 Z"/>
                </svg>
                <svg
                  viewBox="0 0 36 36"
                  className="h-8 w-8 md:h-10 md:w-10 text-white transition-transform group-hover:scale-110"
                  fill="currentColor"
                >
                  <path d="M18,2 L32,12 L32,34 L4,34 L4,12 L18,2 Z M18,4.83 L6,13.415 L6,32 L30,32 L30,13.415 L18,4.83 Z M16,16 L20,16 L20,34 L16,34 L16,16 Z"/>
                </svg>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-white">
                  Poornaprajna Vidyapeetha
                </div>
                <div className="text-xs md:text-sm text-white/80">
                  Temple Management System
                </div>
              </div>
            </div>
          </Link>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3 md:gap-4">
            <Link href="/history">
              <Button
                variant="outline"
                size="sm"
                className="hidden md:flex h-11 bg-white/10 hover:bg-white/20 border-white/20 text-white"
              >
                <History className="h-4 w-4 mr-2" />
                Booking History
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="sm"
                className="h-11 bg-white/20 hover:bg-white/30 text-white"
              >
                <LogIn className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Log Out</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}