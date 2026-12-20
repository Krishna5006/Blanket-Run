// Pink pixel character SVG component

export function PinkCharacter({ className = "", size = 256 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ imageRendering: 'pixelated' }}
    >
      {/* Hat - Navy */}
      <rect x="12" y="8" width="40" height="8" fill="#1a2332" />
      <rect x="8" y="12" width="4" height="4" fill="#1a2332" />
      <rect x="52" y="12" width="4" height="4" fill="#1a2332" />
      
      {/* Hat details - White stripes */}
      <rect x="20" y="10" width="8" height="2" fill="white" />
      <rect x="36" y="10" width="8" height="2" fill="white" />
      
      {/* Face - Pink */}
      <rect x="12" y="16" width="40" height="28" fill="#FFB6C1" />
      <rect x="8" y="20" width="4" height="20" fill="#FFB6C1" />
      <rect x="52" y="20" width="4" height="20" fill="#FFB6C1" />
      
      {/* Eyes - Navy */}
      <rect x="20" y="24" width="6" height="8" fill="#1a2332" />
      <rect x="38" y="24" width="6" height="8" fill="#1a2332" />
      
      {/* Cheeks - Lighter pink */}
      <rect x="16" y="28" width="4" height="4" fill="#FFC0CB" />
      <rect x="44" y="28" width="4" height="4" fill="#FFC0CB" />
      
      {/* Nose - Navy */}
      <rect x="28" y="30" width="8" height="6" fill="#1a2332" />
      
      {/* Scarf - Orange */}
      <rect x="12" y="40" width="40" height="8" fill="#ff9f4a" />
      <rect x="36" y="44" width="4" height="12" fill="#ff9f4a" />
      
      {/* Scarf details - Lighter stripes */}
      <rect x="16" y="42" width="32" height="2" fill="#FFB870" />
      
      {/* Body - Pink layers */}
      <rect x="16" y="48" width="32" height="4" fill="#FFB6C1" />
      <rect x="16" y="52" width="32" height="4" fill="#FFA6B1" />
      <rect x="16" y="56" width="32" height="4" fill="#FF96A1" />
      
      {/* Feet - Navy */}
      <rect x="16" y="60" width="12" height="4" fill="#1a2332" />
      <rect x="36" y="60" width="12" height="4" fill="#1a2332" />
    </svg>
  );
}
