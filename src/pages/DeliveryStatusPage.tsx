// Delivery status page - Blanket Run style

import { useState, useEffect } from 'react';
import type { Claim } from '@/types';
import { dataService } from '@/services';
import { canConfirmPickup, canMarkDelivered } from '@/services/logic/claimLogic';
import { Button } from '@/components/Button';
import { formatItemType } from '@/utils/format';
import { getItemTypeIcon } from '@/utils/icons';

export function DeliveryStatusPage() {
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadClaims();
  }, []);

  async function loadClaims() {
    setLoading(true);
    setError('');
    try {
      const data = await dataService.getClaims();
      setClaims(data);
    } catch (err) {
      setError('Failed to load claims. Please refresh the page and try again.');
      if (import.meta.env.DEV) {
        console.error('Failed to load claims:', err);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateStatus(claimId: string, status: 'Picked up' | 'Delivered' | 'Cancelled') {
    setUpdating(true);
    setError('');
    try {
      const response = await dataService.updateClaimStatus(claimId, status);
      if (response.success) {
        await loadClaims();
      } else {
        setError(response.error || 'Failed to update status. Please try again.');
      }
    } catch (err) {
      setError('An error occurred while updating status. Please try again.');
      if (import.meta.env.DEV) {
        console.error('Failed to update status:', err);
      }
    } finally {
      setUpdating(false);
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

  const activeClaims = claims.filter(c => c.status === 'Claimed' || c.status === 'Picked up');
  const completedClaims = claims.filter(c => c.status === 'Delivered');

  if (claims.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="retro-card bg-white p-12 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-xl font-display font-bold mb-2">No delivery runs yet</h3>
          <p className="text-gray-600 mb-4">Claim a run to get started!</p>
        </div>
      </div>
    );
  }

  // Show ALL active claims, not just the first one
  const activeClaimsToShow = activeClaims;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Error State */}
      {error && (
        <div className="retro-card bg-br-red/10 border-br-red text-br-red px-6 py-4 mb-6 font-display">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={() => setError('')}
              className="ml-4 text-br-red font-bold text-xl hover:opacity-70"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <h1 className="text-4xl font-display font-black uppercase text-br-navy mb-2">
        My Delivery
      </h1>
      <p className="text-br-navy/70 mb-6">
        {activeClaims.length} active run{activeClaims.length !== 1 ? 's' : ''} · {completedClaims.length} completed
      </p>

      {/* Active Claims - Show ALL */}
      {activeClaimsToShow.map((activeClaim, index) => (
        <div key={activeClaim.id} className="mb-8">
          <h2 className="text-2xl font-display font-black uppercase text-br-navy mb-2">
            Run BR-{activeClaim.id.substring(1, 4)} {index === 0 && activeClaims.length > 1 && '(Latest)'}
          </h2>
          <p className="text-br-navy/70 mb-6">
            {activeClaim.quantity} {formatItemType(activeClaim.itemType)} · {activeClaim.donorName.split(' ')[0]} to {activeClaim.shelterName.split(' ')[0]} · volunteer: Dev (sample)
          </p>

          {/* Progress Steps */}
          <div className="retro-card bg-white p-6 mb-6">
            <div className="grid grid-cols-3 gap-4">
              {/* Step 1: Claimed */}
              <div className="text-center">
                <div className={`w-16 h-16 mx-auto mb-2 border-4 border-black flex items-center justify-center font-display text-2xl font-black ${
                  activeClaim.status === 'Claimed' ? 'bg-br-green text-white' : 'bg-br-green text-white'
                }`}>
                  {activeClaim.status === 'Claimed' || activeClaim.status === 'Picked up' || activeClaim.status === 'Delivered' ? '✓' : '1'}
                </div>
                <div className="font-display font-bold mb-1">Claimed</div>
                <div className="text-xs text-gray-600">Today, 6:10 pm</div>
              </div>

              {/* Step 2: Picked up */}
              <div className="text-center">
                <div className={`w-16 h-16 mx-auto mb-2 border-4 border-black flex items-center justify-center font-display text-2xl font-black ${
                  activeClaim.status === 'Picked up' || activeClaim.status === 'Delivered' ? 'bg-br-green text-white' : 'bg-white'
                }`}>
                  {activeClaim.status === 'Picked up' || activeClaim.status === 'Delivered' ? '✓' : '2'}
                </div>
                <div className="font-display font-bold mb-1">Picked up</div>
                <div className="text-xs text-gray-600">
                  {activeClaim.status === 'Picked up' || activeClaim.status === 'Delivered' ? 'Complete' : 'Waiting'}
                </div>
              </div>

              {/* Step 3: Delivered */}
              <div className="text-center">
                <div className={`w-16 h-16 mx-auto mb-2 border-4 border-black flex items-center justify-center font-display text-2xl font-black ${
                  activeClaim.status === 'Delivered' ? 'bg-br-green text-white' : 'bg-white'
                }`}>
                  {activeClaim.status === 'Delivered' ? '✓' : '3'}
                </div>
                <div className="font-display font-bold mb-1">Delivered</div>
                <div className="text-xs text-gray-600">Waiting</div>
              </div>
            </div>
          </div>

          {/* Pickup and Drop-off Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Pickup */}
            <div className="retro-card bg-white p-5">
              <div className="text-xs font-display font-bold uppercase tracking-wide mb-3">
                PICKUP
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{activeClaim.donorName}</h3>
              <div className="text-sm space-y-1 text-gray-700">
                <div>{activeClaim.pickupAddress}</div>
                <div>{activeClaim.donorPhone}</div>
                <div className="text-xs">{activeClaim.donorEmail}</div>
              </div>
              {activeClaim.donorName.includes('Ring') && (
                <div className="mt-3 text-sm italic text-gray-600">
                  Ring the side bell.
                </div>
              )}
            </div>

            {/* Drop-off */}
            <div className="retro-card bg-white p-5">
              <div className="text-xs font-display font-bold uppercase tracking-wide mb-3">
                DROP-OFF
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{activeClaim.shelterName}</h3>
              <div className="text-sm space-y-1 text-gray-700">
                <div>{activeClaim.deliveryAddress}</div>
                <div>{activeClaim.shelterPhone}</div>
                <div className="text-xs">{activeClaim.shelterEmail}</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="retro-card bg-white p-5">
            <div className="flex gap-3">
              {canConfirmPickup(activeClaim) && (
                <>
                  <Button
                    variant="primary"
                    onClick={() => handleUpdateStatus(activeClaim.id, 'Picked up')}
                    disabled={updating}
                    fullWidth
                  >
                    {updating ? 'Confirming...' : 'Confirm pickup'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleUpdateStatus(activeClaim.id, 'Cancelled')}
                    disabled={updating}
                  >
                    Cancel claim
                  </Button>
                </>
              )}
              {canMarkDelivered(activeClaim) && (
                <Button
                  variant="primary"
                  onClick={() => handleUpdateStatus(activeClaim.id, 'Delivered')}
                  disabled={updating}
                  fullWidth
                >
                  {updating ? 'Marking...' : 'Mark delivered'}
                </Button>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Completed Claims */}
      {completedClaims.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-display font-black uppercase text-br-navy mb-4">
            Completed runs
          </h2>
          <div className="space-y-3">
            {completedClaims.map(claim => (
              <div key={claim.id} className="retro-card bg-white p-4">
                <div className="flex items-center gap-4">
                  <img src={getItemTypeIcon(claim.itemType)} alt={claim.itemType} className="w-8 h-8 object-contain" />
                  <div className="flex-1">
                    <div className="font-bold">
                      {claim.quantity} {formatItemType(claim.itemType)}
                    </div>
                    <div className="text-sm text-gray-600">
                      {claim.donorName} → {claim.shelterName}
                    </div>
                  </div>
                  <div className="retro-badge px-3 py-1 bg-br-green text-xs font-display font-bold uppercase text-white">
                    DELIVERED
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
