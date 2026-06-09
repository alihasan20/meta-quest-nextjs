export default function BentoGrid() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 space-y-24 md:space-y-32">

        {/* Section 1: Play together, stay together */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          <div className="w-full md:w-1/2">
            <div className="w-full aspect-video bg-gray-100 rounded-[24px] relative overflow-hidden border border-gray-200">
              {/* Image Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium text-sm bg-gradient-to-br from-gray-50 to-gray-200">
                <img src="https://lookaside.fbsbx.com/elementpath/media/?media_id=1155700339535048&version=1746802894&transcode_extension=webp" alt="" />
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-[38px] md:text-[44px] font-medium text-meta-dark leading-[1.1] mb-6 tracking-tight">
              Play together,<br />stay together
            </h2>
            <p className="text-meta-text text-[16px] leading-relaxed max-w-md">
              Take family bonding to the next level by screen-casting your new favourite titles, tallying wins and more.
            </p>
          </div>
        </div>

        {/* Section 2: New kinds of good times (Reversed Layout) */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-24">
          <div className="w-full md:w-1/2">
            <div className="w-full aspect-video bg-gray-100 rounded-[24px] relative overflow-hidden border border-gray-200">
              {/* Image Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium text-sm bg-gradient-to-br from-gray-50 to-gray-200">
                <img src="https://lookaside.fbsbx.com/elementpath/media/?media_id=1263983768358377&version=1746802891&transcode_extension=webp" alt="" />
              </div>
              
              {/* Music Valley Bottom-Left Badge */}
              <div className="absolute bottom-5 left-5 bg-black/60 backdrop-blur-md rounded-xl p-1.5 pr-4 flex items-center gap-3 border border-white/10 shadow-lg cursor-pointer">
                <div className="w-8 h-8 bg-gradient-to-tr from-purple-700 via-pink-600 to-orange-500 rounded-lg cursor-pointer">
                  <img src="https://lookaside.fbsbx.com/elementpath/media/?media_id=3791894937739011&version=1746802906&transcode_extension=webp" alt="" />
                </div>
                <span className="text-white text-[13px] font-semibold tracking-wide cursor-pointer">Music Valley</span>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-[38px] md:text-[44px] font-medium text-meta-dark leading-[1.1] mb-6 tracking-tight">
              New kinds of good<br />times
            </h2>
            <p className="text-meta-text text-[16px] leading-relaxed max-w-md">
              There's no place like home to connect in meaningful ways and create new memories. Get together and enjoy unparalleled stage views of your favourite music artists.
            </p>
          </div>
        </div>

        {/* Section 3: So much to get into */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          <div className="w-full md:w-1/2">
            <div className="w-full aspect-video bg-gray-100 rounded-[24px] relative overflow-hidden border border-gray-200">
              {/* Image Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium text-sm bg-gradient-to-br from-gray-50 to-gray-200">
                <img src="https://lookaside.fbsbx.com/elementpath/media/?media_id=565167699237166&version=1746802921&transcode_extension=webp" alt="" />
              </div>
              
              {/* Super Rumble Bottom-Left Badge */}
              <div className="absolute bottom-5 left-5 bg-black/60 backdrop-blur-md rounded-xl p-1.5 pr-4 flex items-center gap-3 border border-white/10 shadow-lg cursor-pointer">
                <div className="w-8 h-8 bg-gradient-to-tr from-blue-700 via-cyan-500 to-teal-400 rounded-lg flex items-center justify-center">
                  {/* Faux icon graphic */}
                  <div className="w-8 h-8 bg-gradient-to-tr from-purple-700 via-pink-600 to-orange-500 rounded-lg cursor-pointer">
                  <img src="https://lookaside.fbsbx.com/elementpath/media/?media_id=1974540909625699&version=1747379740&transcode_extension=webp" alt="" />
                </div>
                </div>
                <span className="text-white text-[13px] font-semibold tracking-wide cursor-pointer">Super Rumble</span>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-[38px] md:text-[44px] font-medium text-meta-dark leading-[1.1] mb-6 tracking-tight">
              So much to get into
            </h2>
            <p className="text-meta-text text-[16px] leading-relaxed max-w-md">
              From fast-paced multiplayer games such as Super Rumble to heart-pumping workouts to watch parties for your favourite programmes and films, the whole family will want a turn.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}