// Winter footer with snow scene - delivery person, truck, boxes

export function WinterFooter() {
  return (
    <div className="relative w-full mt-20 overflow-hidden">
      {/* Sky gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/40 h-full"></div>

      {/* Snow ground - wavy terrain */}
      <svg
        className="absolute bottom-0 w-full h-32"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Multiple layers of snow waves */}
        <path
          d="M0,70 Q180,50 360,70 T720,70 T1080,70 T1440,70 L1440,120 L0,120 Z"
          fill="white"
          opacity="0.95"
        />
        <path
          d="M0,85 Q240,65 480,85 T960,85 T1440,85 L1440,120 L0,120 Z"
          fill="white"
          opacity="0.9"
        />
        <path
          d="M0,95 Q200,80 400,95 T800,95 T1200,95 T1440,95 L1440,120 L0,120 Z"
          fill="white"
        />
      </svg>

      {/* Winter scene elements positioned on the snow */}
      <div className="absolute bottom-0 left-0 w-full h-40 flex items-end justify-between px-8 lg:px-16 pb-6">
        
        {/* LEFT SIDE: Delivery person with shovel and snow pile */}
        <div className="flex items-end gap-3 z-20">
          {/* Snow pile */}
          <div className="relative">
            <div className="w-20 h-16 bg-white rounded-full opacity-90"></div>
            <div className="absolute -top-4 left-4 w-16 h-14 bg-white rounded-full opacity-85"></div>
            <div className="absolute -top-2 left-2 w-12 h-10 bg-white rounded-full opacity-80"></div>
            {/* Sparkles on snow */}
            <div className="absolute top-2 left-6 text-blue-200 text-xs">✦</div>
            <div className="absolute top-6 left-12 text-blue-200 text-xs">✦</div>
          </div>
          
          {/* Delivery person (pixel art style) */}
          <div className="relative mb-1">
            <svg width="40" height="48" viewBox="0 0 40 48" className="pixelated">
              {/* Hat */}
              <rect x="12" y="2" width="16" height="6" fill="#2563eb" />
              <rect x="10" y="8" width="20" height="2" fill="#1e40af" />
              {/* Head */}
              <rect x="14" y="10" width="12" height="10" fill="#f59e0b" />
              {/* Eyes */}
              <rect x="16" y="13" width="2" height="2" fill="#1a1a1a" />
              <rect x="22" y="13" width="2" height="2" fill="#1a1a1a" />
              {/* Body - Blue coat */}
              <rect x="12" y="20" width="16" height="12" fill="#3b82f6" />
              <rect x="14" y="22" width="4" height="8" fill="#2563eb" />
              <rect x="22" y="22" width="4" height="8" fill="#2563eb" />
              {/* Legs */}
              <rect x="14" y="32" width="5" height="10" fill="#1e3a8a" />
              <rect x="21" y="32" width="5" height="10" fill="#1e3a8a" />
              {/* Boots */}
              <rect x="13" y="42" width="6" height="4" fill="#18181b" />
              <rect x="21" y="42" width="6" height="4" fill="#18181b" />
            </svg>
          </div>

          {/* Shovel */}
          <div className="relative mb-2">
            <div className="w-1 h-16 bg-amber-800"></div>
            <div className="absolute -bottom-1 -left-2 w-5 h-6 bg-gray-400 border-2 border-gray-500 rounded-sm"></div>
          </div>
        </div>

        {/* CENTER-LEFT: Delivery truck with boxes */}
        <div className="flex items-end gap-4 z-10">
          {/* Truck (pixel art style) */}
          <div className="relative mb-1">
            <svg width="80" height="50" viewBox="0 0 80 50" className="pixelated">
              {/* Truck cab */}
              <rect x="8" y="20" width="24" height="20" fill="#3b82f6" />
              <rect x="10" y="22" width="8" height="8" fill="#93c5fd" /> {/* Window */}
              <rect x="12" y="24" width="4" height="4" fill="#60a5fa" />
              {/* Cargo area */}
              <rect x="32" y="12" width="32" height="28" fill="#f97316" />
              <rect x="34" y="14" width="28" height="24" fill="#fb923c" />
              {/* Cargo lines */}
              <rect x="40" y="16" width="16" height="2" fill="#ea580c" />
              <rect x="40" y="22" width="16" height="2" fill="#ea580c" />
              <rect x="40" y="28" width="16" height="2" fill="#ea580c" />
              {/* Wheels */}
              <circle cx="20" cy="42" r="6" fill="#1a1a1a" />
              <circle cx="20" cy="42" r="4" fill="#525252" />
              <circle cx="56" cy="42" r="6" fill="#1a1a1a" />
              <circle cx="56" cy="42" r="4" fill="#525252" />
              {/* Headlights */}
              <rect x="6" y="26" width="2" height="4" fill="#fef08a" />
            </svg>
          </div>

          {/* Boxes near truck */}
          <div className="flex gap-2 items-end mb-2">
            <div className="relative w-10 h-10 bg-amber-700 border-3 border-amber-900">
              <div className="absolute inset-1 border border-amber-900/40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-1 bg-amber-900/60"></div>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER: Single box */}
        <div className="flex items-end z-10 mb-3">
          <div className="relative w-12 h-12 bg-amber-600 border-3 border-amber-900">
            <div className="absolute inset-2 border border-amber-800/50"></div>
            <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-b from-amber-500 to-transparent"></div>
          </div>
        </div>

        {/* CENTER-RIGHT: Ice cubes scattered */}
        <div className="flex gap-2 items-end mb-4 z-10">
          <div className="w-6 h-6 bg-blue-100 border-2 border-blue-300 opacity-70 rotate-12 shadow-lg"></div>
          <div className="w-5 h-5 bg-blue-50 border-2 border-blue-200 opacity-60 -rotate-6 mt-2"></div>
          <div className="w-7 h-7 bg-blue-100 border-2 border-blue-300 opacity-80"></div>
        </div>

        {/* RIGHT SIDE: Stacked wooden crates */}
        <div className="flex items-end gap-2 z-20">
          {/* Crate stack */}
          <div className="relative">
            {/* Bottom crate */}
            <div className="relative w-16 h-16 bg-amber-700 border-4 border-amber-900">
              <div className="absolute inset-2 border-2 border-amber-800/60"></div>
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-amber-900/70"></div>
              <div className="absolute top-0 left-1/2 w-0.5 h-full bg-amber-900/70"></div>
            </div>
            {/* Top crate */}
            <div className="absolute -top-14 left-2 w-14 h-14 bg-amber-600 border-4 border-amber-900">
              <div className="absolute inset-2 border-2 border-amber-800/60"></div>
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-amber-900/70"></div>
              <div className="absolute top-0 left-1/2 w-0.5 h-full bg-amber-900/70"></div>
              {/* Snow on top */}
              <div className="absolute -top-2 left-0 w-full h-3 bg-white rounded-full opacity-80"></div>
            </div>
          </div>

          {/* Another tall crate */}
          <div className="relative w-14 h-20 bg-amber-700 border-4 border-amber-900">
            <div className="absolute inset-2 border-2 border-amber-800/60"></div>
            <div className="absolute top-1/3 left-0 w-full h-0.5 bg-amber-900/70"></div>
            <div className="absolute top-2/3 left-0 w-full h-0.5 bg-amber-900/70"></div>
            <div className="absolute top-0 left-1/2 w-0.5 h-full bg-amber-900/70"></div>
            {/* Snow on top */}
            <div className="absolute -top-2 left-0 w-full h-2 bg-white rounded-full opacity-90"></div>
          </div>

          {/* Snow pile on right */}
          <div className="relative ml-2">
            <div className="w-16 h-12 bg-white rounded-full opacity-90"></div>
            <div className="absolute -top-3 left-2 w-14 h-11 bg-white rounded-full opacity-85"></div>
            <div className="absolute top-1 right-2 text-blue-200 text-xs">✦</div>
          </div>
        </div>
      </div>

      {/* Floating snowflakes throughout the scene */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-8 left-[8%] text-white text-2xl opacity-70 animate-pulse">❄</div>
        <div className="absolute top-12 left-[15%] text-white text-xl opacity-50 animate-pulse" style={{ animationDelay: '0.3s' }}>❄</div>
        <div className="absolute top-6 left-[28%] text-white text-lg opacity-60 animate-pulse" style={{ animationDelay: '0.8s' }}>❄</div>
        <div className="absolute top-10 left-[42%] text-white text-2xl opacity-40 animate-pulse" style={{ animationDelay: '1.2s' }}>❄</div>
        <div className="absolute top-5 left-[55%] text-white text-xl opacity-65 animate-pulse" style={{ animationDelay: '1.6s' }}>❄</div>
        <div className="absolute top-14 right-[35%] text-white text-lg opacity-55 animate-pulse" style={{ animationDelay: '2s' }}>❄</div>
        <div className="absolute top-8 right-[22%] text-white text-2xl opacity-60 animate-pulse" style={{ animationDelay: '2.4s' }}>❄</div>
        <div className="absolute top-11 right-[12%] text-white text-xl opacity-50 animate-pulse" style={{ animationDelay: '2.8s' }}>❄</div>
        <div className="absolute top-16 right-[5%] text-white text-lg opacity-70 animate-pulse" style={{ animationDelay: '3.2s' }}>❄</div>
      </div>

      {/* Sparkles on snow ground */}
      <div className="absolute bottom-8 left-[20%] text-blue-200 text-sm opacity-70">✦</div>
      <div className="absolute bottom-10 left-[45%] text-blue-200 text-xs opacity-60">✦</div>
      <div className="absolute bottom-7 right-[30%] text-blue-200 text-sm opacity-80">✦</div>
      <div className="absolute bottom-12 right-[15%] text-blue-200 text-xs opacity-50">✦</div>
    </div>
  );
}
