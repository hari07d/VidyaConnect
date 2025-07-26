import React from 'react';

function HeroSection({ overlayEffect }) {
  return (
    <div className="relative">
      <img
        src="https://images.unsplash.com/photo-1695654528093-83580358783d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
        alt="Hero Image"
        className="w-full h-96 object-cover"
      />
      <div className="absolute inset-0">
        {overlayEffect === 'classic' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-orange-900/30 via-transparent to-amber-900/40"></div>
          </>
        )}

        {overlayEffect === 'cosmic' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-blue-900/30 to-indigo-900/50"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-pink-900/40 via-transparent to-cyan-900/30"></div>
            <div className="absolute inset-0" style={{
              background: 'radial-gradient(circle at 30% 70%, rgba(138,43,226,0.2) 0%, transparent 40%), radial-gradient(circle at 70% 30%, rgba(0,191,255,0.15) 0%, transparent 40%)'
            }}></div>
            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
          </>
        )}

        {overlayEffect === 'temple' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 via-orange-800/30 to-yellow-600/20"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/40 via-transparent to-orange-800/40"></div>
            <div className="absolute inset-0" style={{
              background: 'radial-gradient(ellipse at center, rgba(255,140,0,0.1) 0%, transparent 60%)'
            }}></div>
            <div className="absolute inset-0 animate-pulse bg-gradient-to-b from-yellow-500/10 via-transparent to-orange-500/10"></div>
          </>
        )}

        {overlayEffect === 'mystical' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-violet-900/70 via-purple-800/40 to-indigo-900/60"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-emerald-900/30 via-transparent to-teal-900/30"></div>
            <div className="absolute inset-0" style={{
              background: 'conic-gradient(from 0deg at 50% 50%, rgba(138,43,226,0.15) 0%, rgba(75,0,130,0.1) 25%, rgba(0,100,0,0.1) 50%, rgba(138,43,226,0.15) 100%)'
            }}></div>
            <div className="absolute inset-0 animate-spin bg-gradient-to-r from-transparent via-white/3 to-transparent" style={{animationDuration: '30s'}}></div>
          </>
        )}

        {overlayEffect === 'aurora' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-green-900/50 via-blue-800/30 to-purple-900/50"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-cyan-900/40 via-transparent to-pink-900/30"></div>
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(45deg, rgba(0,255,127,0.1) 0%, rgba(30,144,255,0.1) 25%, rgba(138,43,226,0.1) 50%, rgba(255,20,147,0.1) 75%, rgba(0,255,127,0.1) 100%)',
              backgroundSize: '400% 400%',
              animation: 'aurora-shift 8s ease-in-out infinite'
            }}></div>
          </>
        )}

        {overlayEffect === 'mandala' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-purple-900/30 to-orange-800/20"></div>
            <div className="absolute inset-0" style={{
              background: 'radial-gradient(circle at center, rgba(255,215,0,0.1) 0%, rgba(255,140,0,0.08) 20%, rgba(255,69,0,0.05) 40%, transparent 60%)',
              animation: 'mandala-pulse 15s ease-in-out infinite'
            }}></div>
            <div className="absolute inset-0" style={{
              background: 'conic-gradient(from 0deg at 50% 50%, transparent 0%, rgba(255,215,0,0.05) 12.5%, transparent 25%, rgba(255,140,0,0.03) 37.5%, transparent 50%, rgba(255,69,0,0.05) 62.5%, transparent 75%, rgba(255,215,0,0.03) 87.5%, transparent 100%)',
              animation: 'mandala-rotate 20s linear infinite'
            }}></div>
          </>
        )}
      </div>
    </div>
  );
}

export default HeroSection;