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
          className="bg-br-orange border-4 border-black px-5 py-2.5 font-display text-sm font-bold uppercase hover:bg-opacity-90 transition-colors whitespace-nowrap"
        >
          + Add donation
        </button>
      </div>

      {/* Donations Grid */}
      {donations.length === 0 ? (
        <div className="bg-white border-4 border-black p-12 text-center">
          <img src={blanketIcon} alt="No donations" className="w-24 h-24 object-contain mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-display font-bold mb-2">No donations yet</h3>
          <p className="text-gray-600 mb-4">Be the first to list items!</p>
          <button
            onClick={() => navigate('/add-donation')}
            className="bg-br-orange border-4 border-black px-5 py-2.5 font-display text-sm font-bold uppercase"
          >
            Add first donation
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {donations.map((donation) => (
            <div key={donation.id} className="bg-white border-4 border-black p-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display font-bold text-lg mb-1">
                    {donation.donorName}
                  </h3>
                  <div className="text-xs font-bold uppercase tracking-wide text-gray-600">
                    {donation.pickupArea}
                  </div>
                </div>
                <div className={`px-2 py-1 border-2 border-black text-xs font-display font-bold uppercase ${
                  donation.status === 'Available' ? 'bg-br-green/20 text-br-green' :
                  donation.status === 'Partially claimed' ? 'bg-br-orange/20 text-br-orange' :
                  'bg-gray-200 text-gray-700'
                }`}>
                  {donation.status === 'Available' ? 'AVAILABLE' :
                   donation.status === 'Partially claimed' ? 'PARTIALLY CLAIMED' :
                   'FULLY CLAIMED'}
                </div>
              </div>

              {/* Items */}
              <div className="space-y-2 mb-4">
                {donation.items.map((item) => (
                  <div key={item.type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={getItemTypeIcon(item.type)} alt={item.type} className="w-6 h-6 object-contain" />
                      <span className="font-medium text-sm">{formatItemType(item.type)}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">
                        <span className="text-sm">{item.available}</span>
                        <span className="text-gray-500 text-xs"> of {item.total} left</span>
                      </div>
                      {item.available < item.total && (
                        <div className={`text-xs px-2 py-0.5 border-2 border-black inline-block ${
                          item.available === 0 ? 'bg-gray-200' : 'bg-br-orange/20'
                        }`}>
                          {item.available === 0 ? 'FULLY CLAIMED' : 'PARTIALLY CLAIMED'}
                        </div>
                      )}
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
