import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 py-5.5 px-6">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">
        {/* Left Side Links */}
        <div className="flex items-center gap-8">
          {/* Meta Logo */}
          <div className="flex items-center">
            <img 
              src="https://static.xx.fbcdn.net/rsrc.php/y9/r/tL_v571NdZ0.svg" 
              alt="Meta Logo" 
              className="h-[13px] w-auto" 
            />
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-[14px] font-normal text-meta-dark">
            <Link href="#" className="hover:opacity-70 transition">AI glasses</Link>
            <Link href="#" className="hover:opacity-70 transition">Meta Quest</Link>
            <Link href="#" className="hover:opacity-70 transition">Apps and games</Link>
          </div>
        </div>

        {/* Right Side Utilities */}
        <div className="flex items-center gap-5 text-[14px] font-normal text-meta-dark">
          <Link href="#" className="hover:opacity-70 transition hidden lg:inline">Explore Meta</Link>
          <Link href="#" className="hover:opacity-70 transition">Support</Link>
          
          {/* Search utility */}
          <button className="hover:opacity-70 transition cursor-pointer">
            <svg className="w-6 h-6 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          
          {/* Language utility */}
          <button className="hover:opacity-70 transition flex items-center gap-1 cursor-pointer">
            <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <span className="uppercase tracking-wider">IN</span>
          </button>

          {/* Cart */}
          <button className="hover:opacity-70 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M16 7V6a4 4 0 0 0-8 0v1" />
              <rect x="4" y="7" width="16" height="13" rx="2" />
            </svg>
          </button>

          {/* Profile / Account utility (ADDED HERE) */}
          <button className="hover:opacity-70 transition cursor-pointer">
            <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>
          
        </div>
      </div>
    </nav>
  );
}