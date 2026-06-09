import Link from 'next/link';

export default function EnhanceExperience() {
  return (
    <section className="bg-white pb-24">
      
      {/* Top: Enhance the experience CTA */}
      <div className="py-32 text-center">
        <h2 className="text-[40px] md:text-[44px] font-medium text-meta-dark mb-8 tracking-tight">
          Enhance the experience
        </h2>
        
        <Link href="#" className="flex items-center justify-center gap-3 text-meta-blue font-bold hover:underline w-max mx-auto text-[15px]">
          <div className="w-8 h-8 rounded-full border border-meta-blue flex items-center justify-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </div>
          Shop all
        </Link>
      </div>

      {/* Bottom: Newsletter Sign-up */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-8 md:gap-24">
          
          {/* Left Column: Heading */}
          <div className="md:w-[35%] shrink-0">
            <h2 className="text-[22px] font-medium text-meta-text leading-snug">
              Get news and updates<br />from Meta
            </h2>
          </div>
          
          {/* Right Column: Form and Legal Text */}
          <div className="md:w-[65%] max-w-[700px]">
            {/* Input and Button Row */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 border border-gray-300 rounded-[12px] px-4 py-3.5 text-[15px] focus:outline-none focus:border-meta-blue focus:ring-1 focus:ring-meta-blue transition placeholder:text-gray-500 text-meta-dark"
              />
              {/* Note: Kept styling faint like the screenshot to mimic the 'disabled until typed' state */}
              <button className="border border-gray-300 text-gray-400 font-semibold text-[15px] px-8 py-3.5 rounded-full hover:bg-gray-50 transition sm:w-auto w-full">
                Sign up
              </button>
            </div>
            
            {/* Legal Fine Print */}
            <div className="text-[11px] text-meta-text leading-[1.6] space-y-4">
              <p>
                By signing up, you agree to receive updates and marketing messages (e.g. email, social) from Meta about Meta's existing and future products and services.
              </p>
              <p>
                You may withdraw your consent and unsubscribe at any time by clicking the unsubscribe link included in our messages.
              </p>
              <p>
                Your subscription is subject to the <Link href="#" className="text-meta-blue hover:underline">Terms</Link> and <Link href="#" className="text-meta-blue hover:underline">Privacy Policy</Link>.
              </p>
            </div>
          </div>

        </div>
      </div>
      
    </section>
  );
}