// Donations page - Item stash

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Donation } from '@/types';
import { dataService } from '@/services';
import { formatItemType } from '@/utils/format';
import { getItemTypeIcon, blanketIcon } from '@/utils/icons';

export function DonationsPage() {
  const navigate = useNavigate();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDonations();
  }, []);

  async function loadDonations() {
    setLoading(true);
    try {
      const data = await dataService.getDonations();
      setDonations(data);
      setError('');
    } catch (error) {
      setError('Failed to load donations. Please refresh the page and try again.');
      if (import.meta.env.DEV) {
        console.error('Failed to load donations:', error);
      }
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-br-navy border-t-transparent mb-4"></div>
          <div className="font-display text-lg uppercase text-br-navy">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Error State */}
      {error && (
        <div className="bg-br-red/10 border-4 border-br-red text-br-red px-6 py-4 mb-6 font-display">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={() => loadDonations()}
              className="ml-4 bg-br-red text-white px-4 py-2 border-2 border-black font-bold uppercase text-sm hover:bg-opacity-90"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-4xl font-display font-black uppercase text-br-navy mb-2">
            Item stash
          </h1>
          <p className="text-br-navy/70">
            Each card is one home. Only the pickup area shows until you claim.
          </p>
        </div>
        <button
          onClick={() => navigate('/add-donation')}
          className="bg-br-orange retro-button px-5 py-2.5 font-display text-sm font-bold uppercase whitespace-nowrap"
        >
          + Add donation
        </button>
      </div>

      {/* Donations Grid */}
      {donations.length === 0 ? (
        <div className="bg-white retro-card p-12 text-center">
          <img src={blanketIcon} alt="No donations" className="w-24 h-24 object-contain mx-auto mb-4 opacity-50" style={{ imageRendering: 'pixelated' }} />
          <h3 className="text-xl font-display font-bold mb-2">No donations yet</h3>
          <p className="text-gray-600 mb-4">Be the first to list items!</p>
          <button
            onClick={() => navigate('/add-donation')}
            className="bg-br-orange retro-button px-5 py-2.5 font-display text-sm font-bold uppercase"
          >
            Add first donation
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {donations.map((donation) => (
            <div key={donation.id} className="bg-white retro-card p-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-display font-bold text-lg mb-1">
                    {donation.donorName}
                  </h3>
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-500">
                    {donation.pickupArea}
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {donation.items.map((item) => (
                  <div key={item.type} className="flex items-center gap-3">
                    <img 
                      src={getItemTypeIcon(item.type)} 
                      alt={item.type} 
                      className="w-10 h-10 object-contain" 
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <div className="flex-1">
                      <div className="font-bold text-base">{formatItemType(item.type)}</div>
                      <div className="text-sm text-gray-600">
                        {item.available} of {item.total} left
                      </div>
                    </div>
                    <div className={`px-3 py-1 border-2 border-black text-xs font-bold uppercase whitespace-nowrap ${
                      item.available === item.total ? 'bg-br-green text-white' :
                      item.available > 0 ? 'bg-br-orange text-white' :
                      'bg-gray-300 text-gray-700'
                    }`}>
                      {item.available === item.total ? 'AVAILABLE' :
                       item.available > 0 ? 'PARTIALLY CLAIMED' :
                       'FULLY CLAIMED'}
                    </div>
                  </div>
                ))}
              </div>

              {donation.status !== 'Fully claimed' && (
                <button
                  onClick={() => navigate('/claim', { state: { donationId: donation.id } })}
                  className="w-full bg-br-royal border-4 border-black py-2.5 font-display text-sm font-bold uppercase text-white hover:bg-opacity-90 transition-colors"
                >
                  Claim from here
                </button>
              )}

              {donation.status === 'Fully claimed' && (
                <div className="text-xs text-gray-600 italic">
                  All items are spoken for.
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
