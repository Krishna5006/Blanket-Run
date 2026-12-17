// Delivery status page - view and update claim status

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Claim, Volunteer } from '@/types';
import { dataService } from '@/services';
import { canConfirmPickup, canMarkDelivered, getClaimDisplayStatus } from '@/services/logic/claimLogic';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Select } from '@/components/Select';
import { Loading } from '@/components/Loading';
import { EmptyState } from '@/components/EmptyState';
import { ConfirmModal } from '@/components/Modal';
import { formatDateTime, formatItemType, getItemTypeEmoji, formatPhoneNumber } from '@/utils/format';

export function DeliveryStatusPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [selectedVolunteerId, setSelectedVolunteerId] = useState('');
  
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    claimId: string;
    action: 'pickup' | 'delivery' | 'cancel';
  }>({ isOpen: false, claimId: '', action: 'pickup' });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [claimsData, volunteersData] = await Promise.all([
        dataService.getClaims(),
        dataService.getVolunteers(),
      ]);
      setClaims(claimsData);
      setVolunteers(volunteersData);
      
      // Pre-select first volunteer
      if (volunteersData.length > 0) {
        setSelectedVolunteerId(volunteersData[0].id);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredClaims = selectedVolunteerId
    ? claims.filter(c => c.volunteerId === selectedVolunteerId)
    : claims;

  const activeClaims = filteredClaims.filter(c => c.status === 'Claimed' || c.status === 'Picked up');
  const completedClaims = filteredClaims.filter(c => c.status === 'Delivered');
  const cancelledClaims = filteredClaims.filter(c => c.status === 'Cancelled');

  async function handleUpdateStatus(claimId: string, action: 'pickup' | 'delivery' | 'cancel') {
    setUpdating(true);
    try {
      const statusMap = {
        pickup: 'Picked up' as const,
        delivery: 'Delivered' as const,
        cancel: 'Cancelled' as const,
      };
      
      const response = await dataService.updateClaimStatus(claimId, statusMap[action]);
      
      if (response.success) {
        await loadData();
      } else {
        alert(response.error || 'Failed to update status');
      }
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('An error occurred');
    } finally {
      setUpdating(false);
      setConfirmModal({ isOpen: false, claimId: '', action: 'pickup' });
    }
  }

  function openConfirmModal(claimId: string, action: 'pickup' | 'delivery' | 'cancel') {
    setConfirmModal({ isOpen: true, claimId, action });
  }

  if (loading) {
    return <Loading message="Loading delivery status..." />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wide mb-2">
          ✅ Delivery Status
        </h1>
        <p className="text-gray-300">
          Track and update your delivery runs
        </p>
      </div>

      {/* Volunteer Filter */}
      <Card className="mb-6">
        <Select
          label="Filter by Volunteer"
          value={selectedVolunteerId}
          onChange={(e) => setSelectedVolunteerId(e.target.value)}
        >
          <option value="">All Volunteers</option>
          {volunteers.map((volunteer) => (
            <option key={volunteer.id} value={volunteer.id}>
              {volunteer.name}
            </option>
          ))}
        </Select>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card variant="warning" className="text-center">
          <div className="text-3xl font-bold text-warning mb-1">
            {activeClaims.length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Active</div>
        </Card>
        <Card variant="success" className="text-center">
          <div className="text-3xl font-bold text-success mb-1">
            {completedClaims.length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Delivered</div>
        </Card>
        <Card variant="default" className="text-center">
          <div className="text-3xl font-bold text-gray-500 mb-1">
            {cancelledClaims.length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Cancelled</div>
        </Card>
      </div>

      {filteredClaims.length === 0 ? (
        <Card>
          <EmptyState
            icon="✅"
            title="No Delivery Runs"
            message="Claim a run to start making deliveries!"
            actionLabel="Claim a Run"
            onAction={() => navigate('/claim')}
          />
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Active Claims */}
          {activeClaims.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white uppercase mb-4">
                Active Runs
              </h2>
              <div className="space-y-4">
                {activeClaims.map((claim) => {
                  const displayStatus = getClaimDisplayStatus(claim);
                  return (
                    <Card key={claim.id} variant="warning">
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="text-2xl mb-1">
                              {getItemTypeEmoji(claim.itemType)}
                            </div>
                            <h3 className="text-lg font-bold text-dark">
                              {claim.quantity} {formatItemType(claim.itemType)}
                            </h3>
                          </div>
                          <Badge variant="warning" className={displayStatus.color}>
                            {displayStatus.icon} {displayStatus.label}
                          </Badge>
                        </div>

                        {/* Route Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Pickup */}
                          <div className="bg-light p-4 rounded-lg border-2 border-gray-200">
                            <div className="font-bold text-primary uppercase text-xs mb-2">
                              📦 Pickup From
                            </div>
                            <div className="text-sm space-y-1">
                              <div className="font-bold">{claim.donorName}</div>
                              <div className="text-gray-600">{claim.pickupAddress}</div>
                              <div className="text-gray-600">{claim.pickupArea}</div>
                              <div className="text-primary">{formatPhoneNumber(claim.donorPhone)}</div>
                              <div className="text-primary text-xs">{claim.donorEmail}</div>
                            </div>
                          </div>

                          {/* Delivery */}
                          <div className="bg-light p-4 rounded-lg border-2 border-gray-200">
                            <div className="font-bold text-success uppercase text-xs mb-2">
                              🏠 Deliver To
                            </div>
                            <div className="text-sm space-y-1">
                              <div className="font-bold">{claim.shelterName}</div>
                              <div className="text-gray-600">{claim.deliveryAddress}</div>
                              <div className="text-gray-600">{claim.deliveryArea}</div>
                              <div className="text-success">{formatPhoneNumber(claim.shelterPhone)}</div>
                              <div className="text-success text-xs">{claim.shelterEmail}</div>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 pt-2 border-t-2 border-gray-200">
                          {canConfirmPickup(claim) && (
                            <>
                              <Button
                                variant="success"
                                size="sm"
                                onClick={() => openConfirmModal(claim.id, 'pickup')}
                                fullWidth
                              >
                                ✓ Confirm Pickup
                              </Button>
                              <Button
                                variant="danger"
                                size="sm"
                                onClick={() => openConfirmModal(claim.id, 'cancel')}
                              >
                                Cancel
                              </Button>
                            </>
                          )}
                          {canMarkDelivered(claim) && (
                            <Button
                              variant="success"
                              size="sm"
                              onClick={() => openConfirmModal(claim.id, 'delivery')}
                              fullWidth
                            >
                              ✓ Mark Delivered
                            </Button>
                          )}
                        </div>

                        {/* Timestamps */}
                        <div className="text-xs text-gray-500 pt-2 border-t border-gray-200">
                          <div>Claimed: {formatDateTime(claim.claimedAt)}</div>
                          {claim.pickedUpAt && <div>Picked up: {formatDateTime(claim.pickedUpAt)}</div>}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Completed Claims */}
          {completedClaims.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white uppercase mb-4">
                Completed Deliveries
              </h2>
              <div className="space-y-4">
                {completedClaims.map((claim) => {
                  const displayStatus = getClaimDisplayStatus(claim);
                  return (
                    <Card key={claim.id} variant="success">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="text-3xl">{getItemTypeEmoji(claim.itemType)}</div>
                          <div>
                            <div className="font-bold text-dark">
                              {claim.quantity} {formatItemType(claim.itemType)}
                            </div>
                            <div className="text-sm text-gray-600">
                              {claim.donorName} → {claim.shelterName}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Delivered: {formatDateTime(claim.deliveredAt!)}
                            </div>
                          </div>
                        </div>
                        <Badge variant="success" className={displayStatus.color}>
                          {displayStatus.icon} {displayStatus.label}
                        </Badge>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={() => handleUpdateStatus(confirmModal.claimId, confirmModal.action)}
        title={
          confirmModal.action === 'pickup'
            ? 'Confirm Pickup'
            : confirmModal.action === 'delivery'
            ? 'Confirm Delivery'
            : 'Cancel Claim'
        }
        message={
          confirmModal.action === 'pickup'
            ? 'Have you picked up the items from the donor?'
            : confirmModal.action === 'delivery'
            ? 'Have you delivered the items to the shelter?'
            : 'Are you sure you want to cancel this claim? The items will be returned to available inventory.'
        }
        confirmLabel={
          confirmModal.action === 'pickup'
            ? 'Yes, Picked Up'
            : confirmModal.action === 'delivery'
            ? 'Yes, Delivered'
            : 'Yes, Cancel'
        }
        confirmVariant={confirmModal.action === 'cancel' ? 'danger' : 'success'}
        isLoading={updating}
      />
    </div>
  );
}
