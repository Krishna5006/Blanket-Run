// Home page - Hero with stats

import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { dataService } from '@/services';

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
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="mb-8">
        <p className="text-sm font-body uppercase tracking-wide mb-4 text-br-navy/70">
          WINTER IS HERE. START A RUN.
        </p>
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-8">
          <div className="flex-1">
            <h1 className="text-5xl md:text-6xl font-display font-black uppercase text-br-navy mb-4 leading-none">
              BLANKET<br />RUN
            </h1>
            <p className="text-lg text-br-navy mb-6 max-w-md">
              Carry warm clothes straight from a donor's door to a shelter. No collection centre: pick a load, pick a shelter, deliver.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={() => navigate('/claim')}
                className="bg-br-orange border-4 border-black px-6 py-3 font-display text-sm font-bold uppercase hover:bg-opacity-90 transition-colors"
              >
                Claim a run
              </button>
              <button
                onClick={() => navigate('/add-donation')}
                className="bg-white border-4 border-black px-6 py-3 font-display text-sm font-bold uppercase hover:bg-gray-100 transition-colors"
              >
                I have items
              </button>
              <button
                onClick={() => navigate('/add-shelter-request')}
                className="bg-white border-4 border-black px-6 py-3 font-display text-sm font-bold uppercase hover:bg-gray-100 transition-colors"
              >
                We need items
              </button>
            </div>
          </div>

          {/* Pixel Art Character */}
          <div className="flex-shrink-0">
            <img src={characterIcon} alt="Delivery character" className="w-48 h-48 object-contain" />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white border-4 border-black p-4">
            <div className="flex items-center gap-3 mb-2">
              <img src={clothingIcon} alt="Items ready" className="w-10 h-10 object-contain" />
              <div className="text-4xl font-display font-black">{stats.itemsReady}</div>
            </div>
            <div className="text-xs font-display font-bold uppercase tracking-wide">
              ITEMS READY TO GO
            </div>
          </div>

          <div className="bg-white border-4 border-black p-4">
            <div className="flex items-center gap-3 mb-2">
              <img src={capIcon} alt="Items needed" className="w-10 h-10 object-contain" />
              <div className="text-4xl font-display font-black">{stats.itemsNeeded}</div>
            </div>
            <div className="text-xs font-display font-bold uppercase tracking-wide">
              ITEMS STILL NEEDED
            </div>
          </div>

          <div className="bg-white border-4 border-black p-4">
            <div className="flex items-center gap-3 mb-2">
              <img src={snowflakeIcon} alt="Runs in progress" className="w-10 h-10 object-contain" />
              <div className="text-4xl font-display font-black">{stats.runsInProgress}</div>
            </div>
            <div className="text-xs font-display font-bold uppercase tracking-wide">
              RUNS IN PROGRESS
            </div>
          </div>

          <div className="bg-white border-4 border-black p-4">
            <div className="flex items-center gap-3 mb-2">
              <img src={blanketIcon} alt="Items delivered" className="w-10 h-10 object-contain" />
              <div className="text-4xl font-display font-black">{stats.itemsDelivered}</div>
            </div>
            <div className="text-xs font-display font-bold uppercase tracking-wide">
              ITEMS DELIVERED
            </div>
          </div>
        </div>
      </div>

      {/* How a run works */}
      <div className="mt-12">
        <h2 className="text-3xl font-display font-black uppercase text-br-navy mb-6">
          How a run works
        </h2>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white border-4 border-black p-6">
            <div className="text-xs font-display font-bold uppercase tracking-wide text-br-royal mb-3">
              LEVEL 1
            </div>
            <h3 className="text-xl font-display font-bold mb-2">Claim</h3>
            <p className="text-sm text-gray-700">
              Choose items at one home and a shelter that needs them.
            </p>
          </div>

          <div className="bg-white border-4 border-black p-6">
            <div className="text-xs font-display font-bold uppercase tracking-wide text-br-royal mb-3">
              LEVEL 2
            </div>
            <h3 className="text-xl font-display font-bold mb-2">Pick up</h3>
            <p className="text-sm text-gray-700">
              Visit the donor and tap Confirm pickup.
            </p>
          </div>

          <div className="bg-white border-4 border-black p-6">
            <div className="text-xs font-display font-bold uppercase tracking-wide text-br-royal mb-3">
              LEVEL 3
            </div>
            <h3 className="text-xl font-display font-bold mb-2">Deliver</h3>
            <p className="text-sm text-gray-700">
              Drop off and tap Mark delivered. The request updates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
