'use client'; // Next.js ke liye zaroori hai kyunki hum hooks (useRef, useState) use kar rahe hain

import { useState, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative w-full h-[calc(100vh-115px)] min-h-[600px] flex items-center overflow-hidden">
      
      {/* Background Video Container */}
      <div className="absolute inset-0 z-0 bg-slate-900">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="https://res.cloudinary.com/dsrnx9v6y/video/upload/v1780944397/13046840_1920_1080_25fps_tl3c6r.mp4"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
      </div>
      
      {/* Text Content */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-6">
        <div className="max-w-[700px]">
          <h1 className="text-[52px] md:text-[68px] font-medium text-white leading-[1.05] tracking-tight mb-8 drop-shadow-lg">
            A whole new way<br />
            to bring the family<br />
            together
          </h1>
          
          <Link href="#" className="flex items-center gap-3 text-blue-300 font-bold hover:text-blue-200 transition w-max group">
            <div className="w-9 h-9 rounded-full border border-current flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>
            <span className="text-[15px] tracking-wide">Explore Quest</span>
          </Link>
        </div>
      </div>

      {/* Play/Pause Button */}
      <button 
        onClick={togglePlay}
        className="absolute bottom-8 right-8 z-20 w-14 h-14 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all hover:scale-105 shadow-lg cursor-pointer"
      >
        {isPlaying ? (
          // Pause Icon
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="5" width="4" height="14" />
            <rect x="14" y="5" width="4" height="14" />
          </svg>
        ) : (
          // Play Icon
          <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

    </section>
  );
}