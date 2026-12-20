// Home page - Hero with stats

import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { dataService } from '@/services';
import { mockDataService } from '@/services/mockDataService';
import { Snowflake } from '@/components/Snowflake';
import { LoadSampleDataModal } from '@/components/LoadSampleDataModal';

// Import pixel art icons
import characterIcon from '@/assets/icons/character.png';
import clothingIcon from '@/assets/icons/clothing.png';
import capIcon from '@/assets/icons/cap.png';
import snowflakeIcon from '@/assets/icons/snowflake.png';
import blanketIcon from '@/assets/icons/blanket.png';

export function HomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    itemsReady: 0,
    itemsNeeded: 0,
    runsInProgress: 0,
    itemsDelivered: 0,
  });
  const [error, setError] = useState('');
  const [showSampleDataModal, setShowSampleDataModal] = useState(false);
  const [sampleDataLoaded, setSampleDataLoaded] = useState(mockDataService.isSampleDataLoaded());

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const [donations, shelters, claims] = await Promise.all([
        dataService.getDonations(),
        dataService.getShelterRequests(),
        dataService.getClaims(),
      ]);

      const itemsReady = donations.reduce((sum, d) => 
        sum + d.items.reduce((s, i) => s + i.available, 0), 0
      );

      const itemsNeeded = shelters.reduce((sum, s) =>
        sum + s.items.reduce((total, i) => total + i.remaining, 0), 0
      );

      const runsInProgress = claims.filter(c => 
        c.status === 'Claimed' || c.status === 'Picked up'
      ).length;

      const itemsDelivered = claims
        .filter(c => c.status === 'Delivered')
        .reduce((sum, c) => sum + c.quantity, 0);

      setStats({ itemsReady, itemsNeeded, runsInProgress, itemsDelivered });
      setError('');
    } catch (error) {
      setError('Failed to load statistics. Please refresh the page.');
      if (import.meta.env.DEV) {
        console.error('Failed to load stats:', error);
      }
    }
  }

  async function handleLoadSampleData() {
    const response = await mockDataService.loadSampleData();
    if (response.success) {
      setSampleDataLoaded(true);
      await loadStats();
    }
  }

  return (
    <div className="max-w-7xl mx-auto relative">
      {/* Error State */}
      {error && (
        <div className="bg-br-red/10 border-4 border-br-red text-br-red px-6 py-4 mb-6 relative z-20 font-display">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={() => loadStats()}
              className="ml-4 bg-br-red text-white px-4 py-2 border-2 border-black font-bold uppercase text-sm hover:bg-opacity-90"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Decorative Snowflakes */}
      <Snowflake className="absolute top-16 right-32 opacity-40" size="lg" />
      <Snowflake className="absolute top-32 right-64 opacity-30" size="sm" />
      <Snowflake className="absolute top-48 left-1/3 opacity-20" size="md" />
      <Snowflake className="absolute bottom-32 right-96 opacity-25" size="md" />

      {/* Hero Section */}
      <div className="mb-12 relative z-10">
        <p className="font-pixel text-xs uppercase tracking-wider mb-6 text-br-navy">
          Winter is here. Start a run.
        </p>
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 mb-12">
          <div className="flex-1 max-w-xl">
            <h1 className="font-display text-6xl md:text-7xl uppercase text-br-navy mb-6 leading-none tracking-tight">
              BLANKET<br />RUN
            </h1>
            <p className="font-body text-base text-br-navy/90 mb-8 leading-relaxed">
              Carry warm clothes straight from a donor's door to a shelter. No collection centre: pick a load, pick a shelter, deliver.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mb-6">
              <button
                onClick={() => navigate('/claim')}
                className="bg-br-orange retro-button px-6 py-3 font-display text-sm uppercase"
              >
                Claim a run
              </button>
              <button
                onClick={() => navigate('/add-donation')}
                className="bg-white retro-button px-6 py-3 font-display text-sm uppercase"
              >
                I have items
              </button>
              <button
                onClick={() => navigate('/add-shelter-request')}
                className="bg-white retro-button px-6 py-3 font-display text-sm uppercase"
              >
                We need items
              </button>
            </div>

            {/* Load Sample Data Button */}
            {!sampleDataLoaded && (
              <button
                onClick={() => setShowSampleDataModal(true)}
                className="bg-br-royal retro-button px-6 py-3 font-display text-sm uppercase text-white hover:bg-opacity-90"
              >
                📦 Load Sample Data
              </button>
            )}
          </div>

          {/* Pixel Art Character */}
          <div className="flex-shrink-0">
            <img src={characterIcon} alt="Delivery character" className="w-64 h-64 object-contain" style={{ imageRendering: 'pixelated' }} />
          </div>
        </div>

        {/* Stats Cards - Single Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white retro-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-display text-5xl">{stats.itemsReady}</div>
              <img src={clothingIcon} alt="Items ready" className="w-12 h-12 object-contain" style={{ imageRendering: 'pixelated' }} />
            </div>
            <div className="font-pixel text-xs uppercase tracking-wide">
              Items ready to go
            </div>
          </div>

          <div className="bg-white retro-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-display text-5xl">{stats.itemsNeeded}</div>
              <img src={capIcon} alt="Items needed" className="w-12 h-12 object-contain" style={{ imageRendering: 'pixelated' }} />
            </div>
            <div className="font-pixel text-xs uppercase tracking-wide">
              Items still needed
            </div>
          </div>

          <div className="bg-white retro-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-display text-5xl">{stats.runsInProgress}</div>
              <img src={snowflakeIcon} alt="Runs in progress" className="w-12 h-12 object-contain" style={{ imageRendering: 'pixelated' }} />
            </div>
            <div className="font-pixel text-xs uppercase tracking-wide">
              Runs in progress
            </div>
          </div>

          <div className="bg-white retro-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-display text-5xl">{stats.itemsDelivered}</div>
              <img src={blanketIcon} alt="Items delivered" className="w-12 h-12 object-contain" style={{ imageRendering: 'pixelated' }} />
            </div>
            <div className="font-pixel text-xs uppercase tracking-wide">
              Items delivered
            </div>
          </div>
        </div>
      </div>

      {/* How a run works */}
      <div className="mt-16 relative z-10">
        <h2 className="font-display text-4xl uppercase text-br-navy mb-8">
          How a run works
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white retro-card p-6">
            <div className="font-pixel text-xs uppercase tracking-wide text-br-royal mb-3">
              Level 1
            </div>
            <h3 className="font-display text-2xl mb-3">Claim</h3>
            <p className="font-body text-sm leading-relaxed text-gray-700">
              Choose items at one home and a shelter that needs them.
            </p>
          </div>

          <div className="bg-white retro-card p-6">
            <div className="font-pixel text-xs uppercase tracking-wide text-br-royal mb-3">
              Level 2
            </div>
            <h3 className="font-display text-2xl mb-3">Pick up</h3>
            <p className="font-body text-sm leading-relaxed text-gray-700">
              Visit the donor and tap Confirm pickup.
            </p>
          </div>

          <div className="bg-white retro-card p-6">
            <div className="font-pixel text-xs uppercase tracking-wide text-br-royal mb-3">
              Level 3
            </div>
            <h3 className="font-display text-2xl mb-3">Deliver</h3>
            <p className="font-body text-sm leading-relaxed text-gray-700">
              Drop off and tap Mark delivered. The request updates.
            </p>
          </div>
        </div>
      </div>

      {/* Load Sample Data Modal */}
      <LoadSampleDataModal
        isOpen={showSampleDataModal}
        onClose={() => setShowSampleDataModal(false)}
        onConfirm={handleLoadSampleData}
      />
    </div>
  );
}
