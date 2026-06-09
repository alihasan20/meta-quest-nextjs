'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Safety() {
  // State to track which accordion tab is currently open (0 or 1)
  const [activeTab, setActiveTab] = useState(0);

  // Store just the image URLs instead of HTML elements to make styling cleaner
  const tabs = [
    {
      id: 0,
      title: "Parent-managed accounts",
      icon: (
        <svg className="w-6 h-6 text-meta-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"></circle>
          <path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      description: "Quest parental controls are designed to give you a level of supervision that's right for your family.",
      imageUrl: "https://lookaside.fbsbx.com/elementpath/media/?media_id=1579779269617944&version=1730315964&transcode_extension=webp"
    },
    {
      id: 1,
      title: "Privacy and safety",
      icon: (
        <svg className="w-6 h-6 text-meta-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round"></rect>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      ),
      description: "Built with safety top of mind, it's easy to personalise your privacy settings on Meta Horizon and Meta Quest.",
      imageUrl: "https://lookaside.fbsbx.com/elementpath/media/?media_id=3948722518748373&version=1730315967&transcode_extension=webp"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Header */}
        <h2 className="text-[40px] md:text-[48px] font-medium text-meta-dark text-center mb-16 tracking-tight">
          Non-stop adventure. Easy to manage.
        </h2>

        {/* Layout Grid */}
        <div className="flex flex-col md:flex-row gap-12 lg:gap-16">
          
          {/* Left Side: Interactive Accordion */}
          <div className="w-full md:w-[35%] flex flex-col">
            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.id;
              
              return (
                <div 
                  key={tab.id} 
                  className={`border-b border-gray-200 ${index === 0 ? 'border-t' : ''} overflow-hidden`}
                >
                  {/* Accordion Button */}
                  <button 
                    onClick={() => setActiveTab(tab.id)}
                    className="w-full flex items-center justify-between py-6 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      {tab.icon}
                      <span className={`text-[20px] ${activeTab === tab.id ? 'font-bold' : 'font-normal'}`}>
                        {tab.title}
                      </span>
                    </div>
                    
                    {/* Plus / Minus Icons */}
                    <div className="text-gray-400">
                      {isActive ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                          <line x1="5" y1="12" x2="19" y2="12" strokeLinecap="round" strokeLinejoin="round"></line>
                        </svg>
                      ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                          <line x1="12" y1="5" x2="12" y2="19" strokeLinecap="round" strokeLinejoin="round"></line>
                          <line x1="5" y1="12" x2="19" y2="12" strokeLinecap="round" strokeLinejoin="round"></line>
                        </svg>
                      )}
                    </div>
                  </button>

                  {/* Expanded Content */}
                  <div 
                    className={`transition-all duration-300 ease-in-out ${
                      isActive ? 'max-h-[300px] opacity-100 pb-8' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[16px] text-meta-dark leading-relaxed mb-6 pl-10">
                      {tab.description}
                    </p>
                    
                    <Link href="#" className="flex items-center gap-3 text-meta-blue font-bold hover:underline w-max pl-10">
                      <div className="w-8 h-8 rounded-full border border-meta-blue flex items-center justify-center">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path>
                        </svg>
                      </div>
                      Learn more
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Dynamic Image Display */}
          <div className="w-full md:w-[65%]">
            <div className="w-full h-[400px] md:h-[550px] rounded-[24px] relative overflow-hidden bg-gray-100 border border-gray-100 shadow-sm">
              
              {/* Image filling the container entirely */}
              <img 
                key={activeTab} // Adding a key forces a clean re-render of the image when tabs change
                src={tabs[activeTab].imageUrl} 
                alt={tabs[activeTab].title}
                className="absolute inset-0 w-full h-full object-cover animate-fade-in"
              />
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}