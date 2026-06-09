'use client';

import { useState, useRef, useEffect } from 'react';

export default function AppSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 1. We added 'imageUrl' to each app object
  const apps = [
    {
      title: "Just Dance VR",
      label: "Just Dance VR",
      imageUrl: "https://lookaside.fbsbx.com/elementpath/media/?media_id=1104517747753000&version=1729806202&transcode_extension=webp" // Replace with your actual image URL
    },
    {
      title: "YouTube VR",
      label: "YouTube VR",
      imageUrl: "https://lookaside.fbsbx.com/elementpath/media/?media_id=1201931244172097&version=1753908935&transcode_extension=webp" // Replace with your actual image URL
    },
    {
      title: "Music Valley",
      label: "Music Valley",
      imageUrl: "https://lookaside.fbsbx.com/elementpath/media/?media_id=1557197865165393&version=1729806234&transcode_extension=webp" // Replace with your actual image URL
    },
    {
      title: "Gorilla Tag",
      label: "Gorilla Tag",
      imageUrl: "https://lookaside.fbsbx.com/elementpath/media/?media_id=522715847214824&version=1729806234&transcode_extension=webp" // Replace with your actual image URL
    }
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % apps.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? apps.length - 1 : prev - 1));
  };

  const startContinuousNext = () => {
    handleNext();
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % apps.length);
    }, 600);
  };

  const startContinuousPrev = () => {
    handlePrev();
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? apps.length - 1 : prev - 1));
    }, 600);
  };

  const stopContinuous = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopContinuous();
  }, []);

  return (
    <section className="pt-32 pb-20 bg-white px-6 overflow-hidden">
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-[38px] font-medium text-meta-dark tracking-tight mb-5">
          Discover the top family experiences
        </h2>
        <button className="border-2 border-gray-200 text-[#0064E0] font-bold text-[14px] px-6 py-2 rounded-full hover:border-[#0064E0] hover:bg-white transition-colors duration-200">
          See all family apps
        </button>
      </div>

      {/* Carousel Track Slider Grid */}
      <div className="max-w-[1400px] mx-auto relative px-4">
        <div 
          className="flex gap-6 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 34.5}%)` }}
        >
          {apps.map((app, index) => (
            <div key={index} className="min-w-[32%] flex-shrink-0 group cursor-pointer">
              
              {/* 2. Updated Card Container to hold the actual image */}
              <div className="h-[280px] rounded-2xl relative overflow-hidden transition-shadow group-hover:shadow-md bg-gray-100">
                
                {/* The actual Image */}
                <img 
                  src={app.imageUrl} 
                  alt={app.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Optional dark gradient overlay so text (if you add any) is readable over images */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
              </div>
              
              {/* Card Label */}
              <p className="mt-4 text-[15px] font-normal text-meta-text tracking-wide px-1">
                {app.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Controls row */}
      <div className="flex items-center justify-center gap-4 mt-12 select-none">
        <button 
          onMouseDown={startContinuousPrev}
          onMouseUp={stopContinuous}
          onMouseLeave={stopContinuous}
          onTouchStart={startContinuousPrev}
          onTouchEnd={stopContinuous}
          className="w-9 h-9 border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:border-gray-400 hover:text-meta-dark transition cursor-pointer"
        >
          <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <div className="flex items-center gap-4 border border-gray-200 bg-white rounded-full px-5 py-2.5">
          <button className="text-meta-dark hover:text-meta-blue transition cursor-pointer">
            <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[9px] border-l-current border-b-[5px] border-b-transparent" />
          </button>
          
          <div className="flex gap-1.5 w-40">
            {apps.map((_, index) => (
              <div 
                key={index} 
                className={`h-1 flex-1 rounded transition-colors duration-300 ${
                  currentSlide === index ? 'bg-meta-blue' : 'bg-gray-200'
                }`} 
              />
            ))}
          </div>
        </div>

        <button 
          onMouseDown={startContinuousNext}
          onMouseUp={stopContinuous}
          onMouseLeave={stopContinuous}
          onTouchStart={startContinuousNext}
          onTouchEnd={stopContinuous}
          className="w-9 h-9 border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:border-gray-400 hover:text-meta-dark transition cursor-pointer"
        >
          <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </section>
  );
}