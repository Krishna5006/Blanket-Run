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
    <div className="min-h-screen bg-br-cream">
      {/* Header */}
      <header className="bg-br-navy border-b-4 border-black">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img src={characterIcon} alt="Blanket Run" className="w-10 h-10 object-contain" />
              <h1 className="text-xl md:text-2xl font-display font-black text-white uppercase tracking-tight">
                BLANKET RUN
              </h1>
            </Link>
            <div className="bg-br-yellow border-3 border-black px-3 py-1 font-display text-xs font-bold uppercase tracking-wide">
              SAMPLE DATA
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b-4 border-black sticky top-0 z-40">
        <div className="container mx-auto px-2">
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
                    'px-4 py-3 font-display text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors border-b-4',
                    isActive
                      ? 'bg-br-navy text-white border-black'
                      : 'text-br-navy border-transparent hover:bg-gray-100'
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
      <main className="bg-br-blue min-h-[calc(100vh-180px)]">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
