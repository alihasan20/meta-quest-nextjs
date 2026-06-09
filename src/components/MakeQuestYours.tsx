export default function MakeQuestYours() {
  return (
    <section className="bg-white pt-20 pb-12 overflow-hidden">
      {/* 50/50 Split Section */}
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Text and Button */}
        <div className="max-w-md">
          <h2 className="text-[36px] md:text-[42px] font-medium text-[#1C1E21] leading-[1.1] tracking-tight mb-7">
            Make Quest yours.<br />
            And theirs.
          </h2>
          <button className="bg-meta-blue text-white px-8 py-3.5 rounded-full font-bold hover:bg-blue-700 transition shadow-sm text-[15px] cursor-pointer">
            Learn more
          </button>
        </div>

        {/* Right Side: Image Container */}
        {/* Note: Drop your cropped image into the public folder and replace this background or use next/image */}
        <div className="w-full h-[400px] md:h-[500px] rounded-[32px] overflow-hidden relative bg-gradient-to-tr from-indigo-50 via-purple-50 to-cyan-50 shadow-sm border border-gray-100 flex items-center justify-center">
             <span className="text-gray-400 font-medium text-sm"><img src="https://lookaside.fbsbx.com/elementpath/media/?media_id=1665161110871200&version=1747436690&transcode_extension=webp" alt="" /></span>
        </div>
      </div>

      {/* Transition Header to the next section */}
      <div className="max-w-[1400px] mx-auto px-6 mt-32 text-center">
        <h2 className="text-[42px] md:text-[56px] font-medium text-meta-dark tracking-tight">
          One headset, fun for everyone
        </h2>
      </div>
    </section>
  );
}