// Animated falling snowflakes effect

import { useEffect, useState } from 'react';

interface Snowflake {
  id: number;
  left: number;
  animationDuration: number;
  size: number;
  delay: number;
}

export function FallingSnowflakes() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    // Generate 20 snowflakes with random properties
    const flakes: Snowflake[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position (%)
      animationDuration: 10 + Math.random() * 20, // 10-30 seconds
      size: 8 + Math.random() * 16, // 8-24px
      delay: Math.random() * 10, // 0-10s delay
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute opacity-60"
          style={{
            left: `${flake.left}%`,
            top: '-20px',
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animation: `fall ${flake.animationDuration}s linear ${flake.delay}s infinite`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: '100%' }}
          >
            {/* Simple pixel snowflake */}
            <rect x="10" y="0" width="4" height="4" fill="white" />
            <rect x="10" y="4" width="4" height="4" fill="white" />
            <rect x="10" y="8" width="4" height="4" fill="white" />
            <rect x="10" y="12" width="4" height="4" fill="white" />
            <rect x="10" y="16" width="4" height="4" fill="white" />
            <rect x="10" y="20" width="4" height="4" fill="white" />
            
            <rect x="0" y="10" width="4" height="4" fill="white" />
            <rect x="4" y="10" width="4" height="4" fill="white" />
            <rect x="8" y="10" width="4" height="4" fill="white" />
            <rect x="16" y="10" width="4" height="4" fill="white" />
            <rect x="20" y="10" width="4" height="4" fill="white" />
            
            <rect x="6" y="6" width="4" height="4" fill="white" />
            <rect x="14" y="14" width="4" height="4" fill="white" />
            <rect x="6" y="14" width="4" height="4" fill="white" />
            <rect x="14" y="6" width="4" height="4" fill="white" />
          </svg>
        </div>
      ))}
      
      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
