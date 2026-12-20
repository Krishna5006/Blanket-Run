// Shelters page - Blanket Run style

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ShelterRequest } from '@/types';
import { dataService } from '@/services';
import { formatItemType } from '@/utils/format';
import { getItemTypeIcon } from '@/utils/icons';

export function SheltersPage() {
  const navigate = useNavigate();
  const [shelterRequests, setShelterRequests] = useState<ShelterRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadShelterRequests();
  }, []);

  async function loadShelterRequests() {
    setLoading(true);
    try {
      const data = await dataService.getShelterRequests();
      setShelterRequests(data);
      setError('');
    } catch (error) {
      setError('Failed to load shelter requests. Please refresh the page and try again.');
      if (import.meta.env.DEV) {
        console.error('Failed to load shelter requests:', error);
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
        <div className="retro-card bg-br-red/10 border-br-red text-br-red px-6 py-4 mb-6 font-display">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={() => loadShelterRequests()}
              className="retro-button ml-4 bg-br-red text-white px-4 py-2 font-bold uppercase text-sm hover:bg-opacity-90"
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
            Shelter quests
          </h1>
          <p className="text-br-navy/70 mb-2">
            Fill the bar. Keep someone warm.
          </p>
          <p className="text-sm text-br-navy/60">
            Bar: green = delivered, orange = on the way, pale = open. Only delivery counts.
          </p>
        </div>
        <button
          onClick={() => navigate('/add-shelter-request')}
          className="retro-button bg-br-orange px-5 py-2.5 font-display text-sm font-bold uppercase hover:bg-opacity-90 transition-colors whitespace-nowrap"
        >
          + Post a request
        </button>
      </div>

      {/* Shelter Requests Grid */}
      {shelterRequests.length === 0 ? (
        <div className="retro-card bg-white p-12 text-center">
          <div className="text-6xl mb-4">🏠</div>
          <h3 className="text-xl font-display font-bold mb-2">No shelter requests yet</h3>
          <p className="text-gray-600 mb-4">Be the first to post a request!</p>
          <button
            onClick={() => navigate('/add-shelter-request')}
            className="retro-button bg-br-orange px-5 py-2.5 font-display text-sm font-bold uppercase"
          >
            Post first request
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shelterRequests.map((request) => {
            const totalAsked = request.items.reduce((sum, item) => sum + item.requested, 0);
            const totalDelivered = request.items.reduce((sum, item) => sum + item.delivered, 0);
            const totalOnWay = request.items.reduce((sum, item) => {
              // Assuming claimed but not delivered counts as "on the way"
              return sum + Math.max(0, item.requested - item.remaining - item.delivered);
            }, 0);

            return (
              <div key={request.id} className="retro-card bg-white p-5">
                {/* Header */}
                <h3 className="font-display font-bold text-lg mb-1">
                  {request.shelterName}
                </h3>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
                  {request.deliveryArea}
                </div>

                {/* Main Item Display */}
                {request.items.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-3">
                      <img 
                        src={getItemTypeIcon(request.items[0].type)} 
                        alt={request.items[0].type} 
                        className="w-12 h-12 object-contain" 
                        style={{ imageRendering: 'pixelated' }}
                      />
                      <div className="flex-1">
                        <div className="text-3xl font-display font-black leading-none">
                          {request.items[0].remaining}
                        </div>
                        <div className="text-sm mt-1">
                          {formatItemType(request.items[0].type)} still needed
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex h-7 border-3 border-black mb-2">
                      {/* Green: Delivered */}
                      {totalDelivered > 0 && (
                        <div
                          className="bg-br-green flex items-center justify-center text-xs font-bold text-white"
                          style={{ width: `${(totalDelivered / totalAsked) * 100}%` }}
                        >
                          {totalDelivered > 0 && <span className="px-1">█</span>}
                        </div>
                      )}
                      {/* Orange: On the way */}
                      {totalOnWay > 0 && (
                        <div
                          className="bg-br-orange flex items-center justify-center text-xs font-bold text-white"
                          style={{ width: `${(totalOnWay / totalAsked) * 100}%` }}
                        >
                          {totalOnWay > 0 && <span className="px-1">█</span>}
                        </div>
                      )}
                      {/* Light gray: Open */}
                      <div className="flex-1 bg-gray-200" />
                    </div>

                    {/* Stats */}
                    <div className="flex justify-between text-xs mb-3">
                      <span>
                        <strong>{totalDelivered}</strong> delivered · <strong>{totalOnWay}</strong> on the way
                      </span>
                      <span>Asked: <strong>{totalAsked}</strong></span>
                    </div>
                  </div>
                )}

                {request.notes && (
                  <p className="text-sm text-gray-700 mb-4">
                    {request.notes}
                  </p>
                )}

                <button
                  onClick={() => navigate('/claim', { state: { shelterId: request.id } })}
                  className="retro-button w-full bg-br-royal py-3 font-display text-sm font-bold uppercase text-white hover:bg-opacity-90 transition-colors"
                >
                  Help this shelter
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
