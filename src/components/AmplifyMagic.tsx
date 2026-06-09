import Link from 'next/link';

export default function AmplifyMagic() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <h2 className="text-[36px] md:text-[40px] font-medium text-[#1C1E21] text-center mb-28 tracking-tight">
          Amplify the magic
        </h2>
        
        {/* 2-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Meta Horizon+ */}
          {/* FIXED: Locked height to h-[420px] and used p-10 */}
          <div className="relative bg-[#F5F6F6] rounded-[24px] p-10 flex flex-col h-[350px] mt-8 md:mt-0">
            
            {/* Floating image */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[220px]">
              <img 
                src="https://lookaside.fbsbx.com/elementpath/media/?media_id=618286694539133&version=1744996165&transcode_extension=webp" 
                alt="Meta Horizon+" 
                className="w-full h-auto rounded-xl drop-shadow-sm" 
              />
            </div>

            {/* FIXED: mt-auto forces this block to the absolute bottom of the container */}
            <div className="mt-auto">
              <h3 className="text-[28px] font-medium text-[#1C1E21] mb-3 tracking-tight">Meta Horizon+</h3>
              <p className="text-[#65676B] text-[15px] leading-relaxed mb-8">
                Unlock a 3-month trial when you buy Meta Quest 3 or 3S.<br className="hidden lg:block" />
                Enjoy an evolving games catalogue, monthly drops,<br className="hidden lg:block" />
                exclusive deals and more.**
              </p>

              <Link href="#" className="flex items-center gap-3 text-[#0064E0] font-bold hover:underline w-max group">
                <div className="w-8 h-8 rounded-full border border-[#0064E0] flex items-center justify-center transition-transform group-hover:scale-105">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path>
                  </svg>
                </div>
                Learn more
              </Link>
            </div>
          </div>

          {/* Card 2: Meta Quest gift cards */}
          {/* FIXED: Locked height to h-[420px] and used p-10 */}
          <div className="relative bg-[#F5F6F6] rounded-[24px] p-10 flex flex-col h-[350px] mt-16 md:mt-0">
            
            {/* Floating image */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[240px]">
              <img 
                src="https://lookaside.fbsbx.com/elementpath/media/?media_id=2596082787265086&version=1730371923&transcode_extension=webp" 
                alt="Meta Quest gift cards" 
                className="w-full h-auto drop-shadow-md" 
              />
            </div>

            {/* FIXED: mt-auto forces this block to the absolute bottom of the container */}
            <div className="mt-auto">
              <h3 className="text-[28px] font-medium text-[#1C1E21] mb-3 tracking-tight">Meta Quest gift cards</h3>
              <p className="text-[#65676B] text-[15px] leading-relaxed mb-8">
                Redeem towards any game or app in store.
              </p>

              <Link href="#" className="flex items-center gap-3 text-[#0064E0] font-bold hover:underline w-max group">
                <div className="w-8 h-8 rounded-full border border-[#0064E0] flex items-center justify-center transition-transform group-hover:scale-105">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path>
                  </svg>
                </div>
                Learn more
              </Link>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer Text */}
        <div className="mt-6 max-w-[580px]">
          <p className="text-[11px] text-[#65676B] leading-relaxed">
            **See <Link href="#" className="text-[#0064E0] hover:underline font-medium">child safety guidance online</Link>. Accounts for 10+. Meta Horizon+ for 13+. Eligibility and auto-renewal terms apply for trial subscription. <Link href="#" className="text-[#0064E0] hover:underline font-medium">See full terms</Link>.
          </p>
        </div>

      </div>
    </section>
  );
}