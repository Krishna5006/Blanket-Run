// Main layout component with navigation - Blanket Run style

import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import characterIcon from '@/assets/icons/character.png';
import { FallingSnowflakes } from './FallingSnowflakes';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: '/', label: 'HOME' },
  { path: '/donations', label: 'DONATIONS' },
  { path: '/shelters', label: 'SHELTERS' },
  { path: '/claim', label: 'CLAIM A RUN' },
  { path: '/delivery', label: 'MY DELIVERY' },
  { path: '/activity', label: 'ACTIVITY' },
];

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-br-blue">
      {/* Falling Snowflakes Animation */}
      <FallingSnowflakes />
      
      {/* Header with Navigation on same line */}
      <header className="bg-br-navy border-b-4 border-black relative z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <img src={characterIcon} alt="Blanket Run" className="w-7 h-7 object-contain" style={{ imageRendering: 'pixelated' }} />
              <h1 className="text-base font-display uppercase tracking-tight text-white">
                BLANKET RUN
              </h1>
            </Link>

            {/* Navigation - Same Line */}
            <nav className="flex items-center gap-0 flex-1 justify-center">
              {navItems.map((item) => {
                const isActive = 
                  item.path === '/' 
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={clsx(
                      'px-4 py-2 font-display text-xs uppercase tracking-wide whitespace-nowrap transition-colors',
                      isActive
                        ? 'bg-white text-br-navy'
                        : 'text-white hover:bg-white/10'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Badge */}
            <div className="bg-br-yellow border-3 border-black px-3 py-1 font-display text-xs uppercase flex-shrink-0">
              Sample data
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-80px)] relative z-10">
        <div className="container mx-auto px-4 py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
