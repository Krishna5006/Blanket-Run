// Main layout component with navigation - Blanket Run style

import { ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { useAuth } from '@/contexts/AuthContext';
import characterIcon from '@/assets/icons/character.png';
import { FallingSnowflakes } from './FallingSnowflakes';
import { LoadSampleDataModal } from './LoadSampleDataModal';
import { WinterFooter } from './WinterFooter';
import { mockDataService } from '@/services/mockDataService';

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
  const navigate = useNavigate();
  const { user, signOutUser } = useAuth();
  const [showSampleDataModal, setShowSampleDataModal] = useState(false);
  const [sampleDataLoaded, setSampleDataLoaded] = useState(mockDataService.isSampleDataLoaded());

  async function handleSignOut() {
    await signOutUser();
    navigate('/auth');
  }

  async function handleLoadSampleData() {
    const response = await mockDataService.loadSampleData();
    if (response.success) {
      setSampleDataLoaded(true);
      // Reload the page to refresh all data
      window.location.reload();
    }
  }

  async function handleRemoveSampleData() {
    const response = await mockDataService.clearAllData();
    if (response.success) {
      setSampleDataLoaded(false);
      // Reload the page to show empty state
      window.location.reload();
    }
  }

  return (
    <div className="min-h-screen bg-br-blue">
      {/* Falling Snowflakes Animation */}
      <FallingSnowflakes />
      
      {/* Header with Navigation on same line */}
      <header className="bg-white border-b-4 border-black relative z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <img src={characterIcon} alt="Blanket Run" className="w-7 h-7 object-contain" style={{ imageRendering: 'pixelated' }} />
              <h1 
                className="text-base font-display uppercase tracking-tight text-br-navy"
                style={{
                  textShadow: '3px 3px 0 #fff'
                }}
              >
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
                        ? 'bg-br-navy text-white'
                        : 'text-br-navy hover:bg-gray-100'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* User Info & Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* User Name */}
              {user && (
                <span className="text-xs text-gray-600 font-medium hidden md:block">
                  {user.name}
                </span>
              )}

              {/* Load/Remove Sample Data Button */}
              {!sampleDataLoaded ? (
                <button
                  onClick={() => setShowSampleDataModal(true)}
                  className="retro-button bg-br-yellow px-3 py-2 font-display text-xs uppercase"
                >
                  SAMPLE DATA
                </button>
              ) : (
                <button
                  onClick={handleRemoveSampleData}
                  className="retro-button bg-br-red px-3 py-2 font-display text-xs uppercase text-white"
                >
                  REMOVE DATA
                </button>
              )}

              {/* Sign Out Button */}
              <button
                onClick={handleSignOut}
                className="retro-button bg-gray-700 px-3 py-2 font-display text-xs uppercase text-white hover:bg-gray-800"
              >
                SIGN OUT
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-80px)] relative z-10">
        <div className="container mx-auto px-4 py-10">
          {children}
        </div>
        
        {/* Winter Footer Scene */}
        <WinterFooter />
      </main>

      {/* Load Sample Data Modal */}
      <LoadSampleDataModal
        isOpen={showSampleDataModal}
        onClose={() => setShowSampleDataModal(false)}
        onConfirm={handleLoadSampleData}
      />
    </div>
  );
}
