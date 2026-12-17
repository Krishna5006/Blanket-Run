// Home page - Donations list

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Donation } from '@/types';
import { dataService } from '@/services';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Loading } from '@/components/Loading';
import { EmptyState } from '@/components/EmptyState';
import { formatRelativeTime, formatItemType, getItemTypeEmoji } from '@/utils/format';

export function HomePage() {
  const navigate = useNavigate();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDonations();
  }, []);

  async function loadDonations() {
    setLoading(true);
    try {
      const data = await dataService.getDonations();
      setDonations(data);
    } catch (error) {
      console.error('Failed to load donations:', error);
    } finally {
      setLoading(false);
    }
  }

  function getStatusVariant(status: Donation['status']): 'success' | 'warning' | 'default' {
    switch (status) {
      case 'Available':
        return 'success';
      case 'Partially claimed':
        return 'warning';
      case 'Fully claimed':
        return 'default';
    }
  }

  if (loading) {
    return <Loading message="Loading donations..." />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wide mb-2">
            📦 Donations
          </h1>
          <p className="text-gray-300">
            Winter clothing available for pickup from donors' homes
          </p>
        </div>
        <Button onClick={() => navigate('/add-donation')} size="lg">
          + Add Donation
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card variant="success" className="text-center">
          <div className="text-3xl font-bold text-success mb-1">
            {donations.filter(d => d.status === 'Available').length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Available</div>
        </Card>
        <Card variant="warning" className="text-center">
          <div className="text-3xl font-bold text-warning mb-1">
            {donations.filter(d => d.status === 'Partially claimed').length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Partial</div>
        </Card>
        <Card variant="default" className="text-center">
          <div className="text-3xl font-bold text-gray-700 mb-1">
            {donations.filter(d => d.status === 'Fully claimed').length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Claimed</div>
        </Card>
      </div>

      {/* Donations List */}
      {donations.length === 0 ? (
        <Card>
          <EmptyState
            icon="📦"
            title="No Donations Yet"
            message="Be the first to donate winter clothing! Click the button above to add a donation."
            actionLabel="Add First Donation"
            onAction={() => navigate('/add-donation')}
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {donations.map((donation) => (
            <Card key={donation.id} variant="default">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Left: Donor Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-dark mb-1">
                        {donation.donorName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        📍 {donation.pickupArea}
                      </p>
                    </div>
                    <Badge variant={getStatusVariant(donation.status)}>
                      {donation.status}
                    </Badge>
                  </div>

                  {donation.notes && (
                    <p className="text-sm text-gray-700 mb-3 italic">
                      "{donation.notes}"
                    </p>
                  )}

                  <div className="text-xs text-gray-500">
                    Posted {formatRelativeTime(donation.createdAt)}
                  </div>
                </div>

                {/* Right: Items */}
                <div className="lg:w-80 bg-light rounded-lg p-4 border-2 border-gray-200">
                  <div className="text-xs font-bold text-gray-600 uppercase mb-2">
                    Available Items
                  </div>
                  <div className="space-y-2">
                    {donation.items.map((item) => (
                      <div
                        key={item.type}
                        className="flex items-center justify-between text-sm"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getItemTypeEmoji(item.type)}</span>
                          <span className="font-medium text-dark">
                            {formatItemType(item.type)}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className={`font-bold ${item.available > 0 ? 'text-success' : 'text-gray-400'}`}>
                            {item.available}
                          </span>
                          <span className="text-gray-500"> / {item.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {donation.status !== 'Fully claimed' && (
                    <Button
                      variant="primary"
                      size="sm"
                      fullWidth
                      className="mt-4"
                      onClick={() => navigate('/claim', { state: { donationId: donation.id } })}
                    >
                      Claim Items
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
