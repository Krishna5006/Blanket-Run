// Main layout component with navigation

import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: '/', label: 'Donations', icon: '📦' },
  { path: '/shelters', label: 'Shelters', icon: '🏠' },
  { path: '/claim', label: 'Claim Run', icon: '🚚' },
  { path: '/delivery', label: 'Delivery', icon: '✅' },
  { path: '/activity', label: 'Activity', icon: '📊' },
];

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-dark-lighter to-dark">
      {/* Header */}
      <header className="bg-dark border-b-4 border-primary shadow-game">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <span className="text-4xl">🏃</span>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wider">
                  Blanket Run
                </h1>
                <p className="text-xs md:text-sm text-primary font-medium">
                  Winter Clothing Coordination
                </p>
              </div>
            </Link>
            <div className="bg-warning/20 border-2 border-warning text-warning px-3 py-1 rounded-lg text-xs font-bold uppercase">
              Demo Mode
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-dark-light border-b-2 border-dark-lighter sticky top-0 z-40 shadow-lg">
        <div className="container mx-auto px-2">
          <div className="flex overflow-x-auto scrollbar-hide">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={clsx(
                    'flex items-center gap-2 px-4 py-3 font-bold uppercase tracking-wide text-sm whitespace-nowrap transition-colors',
                    'border-b-4',
                    isActive
                      ? 'text-primary border-primary bg-primary/10'
                      : 'text-gray-400 border-transparent hover:text-white hover:bg-white/5'
                  )}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark border-t-4 border-primary py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            <span className="text-warning font-bold">⚠️ Demo Data:</span> All names, contacts, and locations are fictional.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Blanket Run &copy; 2024 | Built for WinterHack
          </p>
        </div>
      </footer>
    </div>
  );
}
