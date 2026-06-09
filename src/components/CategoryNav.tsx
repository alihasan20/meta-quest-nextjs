import Link from 'next/link';

export default function CategoryNav() {
  const categories = [
    { 
      name: "Entertainment", 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="5" width="20" height="12" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
          <polygon points="10 8 15 11 10 14" />
        </svg>
      )
    },
    { 
      name: "Gaming", 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M20 9H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2.5c.5 0 1-.5 1.5-1 .5-.5 1.5-.5 2 0 .5.5 1 1 1.5 1H18a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2z" />
          <path d="M2 13h2" />
          <path d="M20 13h2" />
        </svg>
      )
    },
    { 
      name: "Social experiences", 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    },
    { 
      name: "Fitness and wellness", 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <circle cx="14" cy="5" r="2" />
          <path d="M4 11.5L8 14l2-3" />
          <path d="M10 11V7h4l3 3" />
          <path d="M14 11v4l-3 3" />
          <path d="M14 15h4" />
          <path d="M3 16h2" />
          <path d="M5 10h2" />
        </svg>
      )
    },
    { 
      name: "Learning and productivity", 
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
      )
    }
  ];

  return (
    <div className="w-full bg-[#F5F6F6] mt-[68px] h-21 flex items-center"> 
      <div className="max-w-[1400px] mx-auto px-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 md:gap-4 py-3 min-w-max">
          
          {/* Inactive Categories (Now with Blue Pill-Box Hover Effect) */}
          {categories.map((cat, idx) => (
            <Link 
              key={idx} 
              href="#" 
              className="flex items-center gap-3 px-5 py-2.5 rounded-[12px] border border-transparent transition-all duration-200 group hover:bg-white hover:shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:border-gray-100/50"
            >
              <span className="text-[#65676B] group-hover:text-[#0064E0] transition-colors">{cat.icon}</span>
              <span className="text-[14px] font-bold text-[#65676B] group-hover:text-[#0064E0] transition-colors">{cat.name}</span>
            </Link>
          ))}

          {/* Active 'Family' Category (Always looks like a blue pill) */}
          <Link href="#" className="flex items-center gap-3 bg-white text-[#0064E0] px-5 py-2.5 rounded-[12px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] border border-gray-100/50">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <circle cx="13" cy="12" r="1.5" />
              <path d="M15 18v-1a2 2 0 0 0-4 0v1" />
              <circle cx="9" cy="13" r="1" />
              <path d="M8 18v-1a1.5 1.5 0 0 1 2-1.5" />
            </svg>
            <span className="text-[14px] font-bold">Family</span>
          </Link>

        </div>
      </div>
    </div>
  );
}