// Winter footer with snow scene

export function WinterFooter() {
  return (
    <div className="relative w-full mt-16 overflow-hidden">
      {/* Snow ground wave */}
      <svg
        className="w-full h-24"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,60 Q150,40 300,60 T600,60 T900,60 T1200,60 L1200,120 L0,120 Z"
          fill="white"
          opacity="0.9"
        />
        <path
          d="M0,80 Q200,60 400,80 T800,80 T1200,80 L1200,120 L0,120 Z"
          fill="white"
          opacity="0.7"
        />
      </svg>

      {/* Winter scene elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-white/60 flex items-end justify-around px-8 pb-4">
        {/* Snow pile left */}
        <div className="flex items-end gap-2">
          <div className="w-16 h-12 bg-white rounded-full opacity-80"></div>
          <div className="w-12 h-8 bg-white rounded-full opacity-70"></div>
        </div>

        {/* Ice cubes */}
        <div className="flex gap-2 mb-2">
          <div className="w-6 h-6 bg-blue-100 border-2 border-blue-200 opacity-60"></div>
          <div className="w-5 h-5 bg-blue-100 border-2 border-blue-200 opacity-50 mt-1"></div>
        </div>

        {/* Crates */}
        <div className="flex gap-2 items-end">
          <div className="w-12 h-12 bg-amber-700 border-3 border-amber-900 opacity-80 relative">
            <div className="absolute inset-2 border border-amber-900/50"></div>
          </div>
          <div className="w-10 h-14 bg-amber-700 border-3 border-amber-900 opacity-80 relative">
            <div className="absolute inset-2 border border-amber-900/50"></div>
            <div className="absolute top-0 left-0 w-full h-3 bg-white/30"></div>
          </div>
        </div>

        {/* Snow pile right */}
        <div className="flex items-end gap-2">
          <div className="w-14 h-10 bg-white rounded-full opacity-75"></div>
          <div className="w-10 h-8 bg-white rounded-full opacity-80"></div>
        </div>

        {/* Ice cubes scattered */}
        <div className="flex gap-3 mb-1">
          <div className="w-5 h-5 bg-blue-100 border-2 border-blue-200 opacity-50 rotate-12"></div>
          <div className="w-6 h-6 bg-blue-100 border-2 border-blue-200 opacity-60 -rotate-6"></div>
        </div>
      </div>

      {/* Floating snowflakes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-4 left-[10%] text-white text-2xl opacity-60 animate-pulse">❄</div>
        <div className="absolute top-8 left-[25%] text-white text-xl opacity-50 animate-pulse" style={{ animationDelay: '0.5s' }}>❄</div>
        <div className="absolute top-6 left-[45%] text-white text-3xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }}>❄</div>
        <div className="absolute top-10 right-[30%] text-white text-xl opacity-60 animate-pulse" style={{ animationDelay: '1.5s' }}>❄</div>
        <div className="absolute top-5 right-[15%] text-white text-2xl opacity-50 animate-pulse" style={{ animationDelay: '2s' }}>❄</div>
      </div>
    </div>
  );
}
