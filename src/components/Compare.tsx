import Link from 'next/link';

export default function Compare() {
  return (
    <section className="py-20 bg-white">
      {/* Reduced max-width from 1200px to 1060px for a tighter layout */}
      <div className="max-w-[1060px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[32px] md:text-[36px] font-medium text-meta-dark tracking-tight">
            Which headset is right for you?
          </h2>
          <button className="border-2 border-gray-200 text-[#0064E0] font-bold text-[14px] px-6 py-2 rounded-full hover:border-[#0064E0] hover:bg-white transition-colors duration-200">
              Compare headsets
          </button>
        </div>
        
        {/* Main Comparison Cards */}
        {/* Reduced gap from gap-6 to gap-5 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          
          {/* Card 1: Meta Quest 3S */}
          {/* Reduced padding from p-10 to p-8 */}
          <div className="border border-gray-200 rounded-[16px] p-8 flex flex-col items-center text-center bg-white shadow-sm">
            
            {/* Adjusted image height and margin */}
            <div className="w-full h-[180px] mb-6 flex items-center justify-center">
              <img 
                src="https://lookaside.fbsbx.com/elementpath/media/?media_id=1591430361441027&version=1769679714&transcode_extension=webp" 
                alt="Meta Quest 3S" 
                className="w-full h-full object-contain"
              />
            </div>
            
            <h3 className="text-[24px] font-medium text-meta-dark mb-1">Meta Quest 3S</h3>
            <p className="text-[#65676B] text-[14px] mb-5">Unreal device. Unreal price.</p>
            
            {/* Adjusted button padding and text size */}
            <button className="bg-[#0064E0] text-white px-6 py-2 rounded-full font-bold hover:bg-[#0057C2] transition text-[14px] mb-5 inline-block w-max">
              Shop now
            </button>
            
            <div className="flex items-center gap-2 text-[#65676B] text-[14px] font-bold mb-8">
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="6" width="12" height="10" rx="2.5" />
                <path d="M14 9h4.5a2 2 0 0 1 1.8 1.1L22 13.5v2.5a1 1 0 0 1-1 1h-2" />
                <circle cx="6.5" cy="17.5" r="2.5" />
                <circle cx="16.5" cy="17.5" r="2.5" />
                <path d="M9 17.5h5" />
              </svg>
              Free delivery
            </div>

            {/* Feature Table Lines */}
            <div className="w-full space-y-5">
              
              <div className="border-t border-gray-200 pt-5">
                <div className="flex justify-center">
                  <svg className="w-[20px] h-[20px] text-[#1C1E21] mb-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M3 7V5a2 2 0 0 1 2-2h2"/>
                    <path d="M17 3h2a2 2 0 0 1 2 2v2"/>
                    <path d="M21 17v2a2 2 0 0 1-2 2h-2"/>
                    <path d="M7 21H5a2 2 0 0 1-2-2v-2"/>
                    <path d="M12 15c-2.5 0-5-1.5-6-3 1-1.5 3.5-3 6-3s5 1.5 6 3c-1 1.5-3.5 3-6 3z"/>
                    <circle cx="12" cy="12" r="1.5"/>
                  </svg>
                </div>
                <p className="text-[#65676B] text-[13px] font-medium">High-definition resolution (1832 x 1920 pixels per eye)</p>
              </div>
              
              <div className="border-t border-gray-200 pt-5">
                <div className="flex justify-center">
                  <svg className="w-[20px] h-[20px] text-[#1C1E21] mb-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
                    <path d="M16 8L2 22"/>
                    <path d="M17.5 15H9"/>
                  </svg>
                </div>
                <p className="text-[#65676B] text-[13px] font-medium">Lightweight comfort</p>
              </div>
              
              <div className="border-t border-gray-200 pt-5">
                 <div className="flex justify-center gap-4 mb-1.5">
                    <span className="font-bold text-meta-dark text-[14px]">128 GB</span>
                    <span className="font-bold text-meta-dark text-[14px]">256 GB</span>
                 </div>
                 <p className="text-[#65676B] text-[13px] font-medium">Store your games and apps</p>
              </div>

            </div>
          </div>

          {/* Card 2: Meta Quest 3 */}
          <div className="border border-gray-200 rounded-[16px] p-8 flex flex-col items-center text-center bg-white shadow-sm">
            
            <div className="w-full h-[180px] mb-6 flex items-center justify-center">
              <img 
                src="https://lookaside.fbsbx.com/elementpath/media/?media_id=1536313500601625&version=1769679714&transcode_extension=webp" 
                alt="Meta Quest 3" 
                className="w-full h-full object-contain"
              />
            </div>
            
            <h3 className="text-[24px] font-medium text-meta-dark mb-1">Meta Quest 3</h3>
            <p className="text-[#65676B] text-[14px] mb-5">Ultimate power meets premium comfort.</p>
            
            <button className="bg-[#0064E0] text-white px-6 py-2 rounded-full font-bold hover:bg-[#0057C2] transition text-[14px] mb-5 inline-block w-max">
              Shop now
            </button>
            
            <div className="flex items-center gap-2 text-[#65676B] text-[14px] font-bold mb-8">
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="6" width="12" height="10" rx="2.5" />
                <path d="M14 9h4.5a2 2 0 0 1 1.8 1.1L22 13.5v2.5a1 1 0 0 1-1 1h-2" />
                <circle cx="6.5" cy="17.5" r="2.5" />
                <circle cx="16.5" cy="17.5" r="2.5" />
                <path d="M9 17.5h5" />
              </svg>
              Free delivery
            </div>

            {/* Feature Table Lines */}
            <div className="w-full space-y-5">
              
              <div className="border-t border-gray-200 pt-5">
                <div className="flex justify-center">
                  <svg className="w-[20px] h-[20px] text-[#1C1E21] mb-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M3 7V5a2 2 0 0 1 2-2h2"/>
                    <path d="M17 3h2a2 2 0 0 1 2 2v2"/>
                    <path d="M21 17v2a2 2 0 0 1-2 2h-2"/>
                    <path d="M7 21H5a2 2 0 0 1-2-2v-2"/>
                    <path d="M12 15c-2.5 0-5-1.5-6-3 1-1.5 3.5-3 6-3s5 1.5 6 3c-1 1.5-3.5 3-6 3z"/>
                    <circle cx="12" cy="12" r="1.5"/>
                  </svg>
                </div>
                <p className="text-[#65676B] text-[13px] font-medium">4K resolution + Infinite Display (30% more pixels)</p>
              </div>
              
              <div className="border-t border-gray-200 pt-5">
                <div className="flex justify-center">
                  <svg className="w-[20px] h-[20px] text-[#1C1E21] mb-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
                    <path d="M16 8L2 22"/>
                    <path d="M17.5 15H9"/>
                  </svg>
                </div>
                <p className="text-[#65676B] text-[13px] font-medium">Premium slim design</p>
              </div>
              
              <div className="border-t border-gray-200 pt-5">
                 <div className="flex justify-center mb-1.5">
                    <span className="font-bold text-meta-dark text-[14px]">512 GB</span>
                 </div>
                 <p className="text-[#65676B] text-[13px] font-medium">The most storage for the biggest library</p>
              </div>

            </div>
          </div>

        </div>

        {/* Core Capabilities Bottom Box */}
        {/* Adjusted padding and margins */}
        <div className="border border-gray-200 rounded-[20px] p-8 text-center mt-12 bg-white shadow-sm">
          <h3 className="text-[18px] font-medium text-meta-dark mb-10 tracking-tight">
            Core capabilities of every Quest
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 border-b border-gray-200 pb-10 mb-8">
            
            <div className="flex flex-col items-center">
              <div className="text-meta-dark mb-3 flex items-center justify-center h-8">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M4 6l2 2M3 12h2M4 18l2-2" />
                  <circle cx="14" cy="11" r="3" />
                  <path d="M10 19v-2a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v2" />
                </svg>
              </div>
              <p className="text-[#65676B] text-[13px] leading-relaxed max-w-[160px] font-medium">
                Immersive virtual reality experiences
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-meta-dark mb-3 flex items-center justify-center h-8">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <circle cx="15" cy="4" r="1.5" />
                  <path d="M12 9.5L14 7l3 2.5M9.5 13l2.5-3.5L14 12v4.5M10 18.5l2-3" />
                </svg>
              </div>
              <p className="text-[#65676B] text-[13px] leading-relaxed max-w-[160px] font-medium">
                Wireless design to move with freedom
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-meta-dark mb-3 flex items-center justify-center h-8">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="5" y="5" width="14" height="14" rx="2" />
                  <path d="M9 1h1M14 1h1M9 22h1M14 22h1M1 9h1M1 14h1M22 9h1M22 14h1" />
                  <rect x="9" y="9" width="6" height="6" rx="0.5" />
                </svg>
              </div>
              <p className="text-[#65676B] text-[13px] leading-relaxed max-w-[160px] font-medium">
                Powerful performance for smooth gameplay
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-meta-dark mb-3 flex items-center justify-center h-8">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="4" />
                  <circle cx="12" cy="8" r="1" fill="currentColor" />
                  <path d="M10 11.5L9 19a1.5 1.5 0 0 0 1.5 1.5h3A1.5 1.5 0 0 0 15 19l-1-7.5" />
                </svg>
              </div>
              <p className="text-[#65676B] text-[13px] leading-relaxed max-w-[160px] font-medium">
                Touch Plus controllers for precise gameplay
              </p>
            </div>

          </div>
          
          <div className="flex flex-col items-center pt-1">
            <div className="text-meta-dark mb-2">
              <svg className="w-7 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 14">
                <circle cx="6" cy="7" r="5" />
                <circle cx="18" cy="7" r="5" />
                <path d="M11 5a4 4 0 0 1 2 0" />
                <path d="M1 5C0 4 0 4 0 4M23 5c1-1 1-1 1-1" />
              </svg>
            </div>
            <p className="text-[#65676B] text-[13px] font-medium">
              Optional <Link href="#" className="text-[#0064E0] hover:underline font-semibold">prescription lenses</Link> add-on compatibility
            </p>
          </div>

        </div>
        
      </div>
    </section>
  );
}