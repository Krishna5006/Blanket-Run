// Main layout component with navigation - Blanket Run style

import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import characterIcon from '@/assets/icons/character.png';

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
      {/* Header */}
      <header className="bg-br-navy border-b-4 border-black">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <img src={characterIcon} alt="Blanket Run" className="w-7 h-7 object-contain" style={{ imageRendering: 'pixelated' }} />
              <h1 className="text-base font-black text-white uppercase tracking-tight">
                BLANKET RUN
              </h1>
            </Link>
            <div className="bg-br-yellow border-3 border-black px-3 py-1 text-xs font-black uppercase">
              Sample data
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-br-navy border-b-4 border-black">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto">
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
                    'px-4 py-2.5 text-xs font-black uppercase tracking-wide whitespace-nowrap transition-colors border-r-2 border-black/20 last:border-r-0',
                    isActive
                      ? 'bg-white text-br-navy'
                      : 'text-white hover:bg-white/10'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-140px)]">
        <div className="container mx-auto px-4 py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
