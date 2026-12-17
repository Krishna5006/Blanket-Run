// Shelter requests page

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ShelterRequest } from '@/types';
import { dataService } from '@/services';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Loading } from '@/components/Loading';
import { EmptyState } from '@/components/EmptyState';
import { formatRelativeTime, formatItemType, getItemTypeEmoji } from '@/utils/format';

export function SheltersPage() {
  const navigate = useNavigate();
  const [shelterRequests, setShelterRequests] = useState<ShelterRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadShelterRequests();
  }, []);

  async function loadShelterRequests() {
    setLoading(true);
    try {
      const data = await dataService.getShelterRequests();
      setShelterRequests(data);
    } catch (error) {
      console.error('Failed to load shelter requests:', error);
    } finally {
      setLoading(false);
    }
  }

  function getStatusVariant(status: ShelterRequest['status']): 'primary' | 'warning' | 'success' {
    switch (status) {
      case 'Open':
        return 'primary';
      case 'Partially fulfilled':
        return 'warning';
      case 'Fulfilled':
        return 'success';
    }
  }

  if (loading) {
    return <Loading message="Loading shelter requests..." />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wide mb-2">
            🏠 Shelter Requests
          </h1>
          <p className="text-gray-300">
            Shelters requesting winter clothing donations
          </p>
        </div>
        <Button onClick={() => navigate('/add-shelter-request')} size="lg">
          + Add Request
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card variant="primary" className="text-center">
          <div className="text-3xl font-bold text-primary mb-1">
            {shelterRequests.filter(s => s.status === 'Open').length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Open</div>
        </Card>
        <Card variant="warning" className="text-center">
          <div className="text-3xl font-bold text-warning mb-1">
            {shelterRequests.filter(s => s.status === 'Partially fulfilled').length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Partial</div>
        </Card>
        <Card variant="success" className="text-center">
          <div className="text-3xl font-bold text-success mb-1">
            {shelterRequests.filter(s => s.status === 'Fulfilled').length}
          </div>
          <div className="text-sm text-gray-600 font-medium uppercase">Fulfilled</div>
        </Card>
      </div>

      {/* Shelter Requests List */}
      {shelterRequests.length === 0 ? (
        <Card>
          <EmptyState
            icon="🏠"
            title="No Shelter Requests Yet"
            message="Be the first shelter to request winter clothing donations!"
            actionLabel="Add First Request"
            onAction={() => navigate('/add-shelter-request')}
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {shelterRequests.map((request) => (
            <Card key={request.id} variant="default">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Left: Shelter Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-dark mb-1">
                        {request.shelterName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        📍 {request.deliveryArea}
                      </p>
                    </div>
                    <Badge variant={getStatusVariant(request.status)}>
                      {request.status}
                    </Badge>
                  </div>

                  {request.notes && (
                    <p className="text-sm text-gray-700 mb-3 italic">
                      "{request.notes}"
                    </p>
                  )}

                  <div className="text-xs text-gray-500">
                    Posted {formatRelativeTime(request.createdAt)}
                  </div>
                </div>

                {/* Right: Items */}
                <div className="lg:w-80 bg-light rounded-lg p-4 border-2 border-gray-200">
                  <div className="text-xs font-bold text-gray-600 uppercase mb-2">
                    Requested Items
                  </div>
                  <div className="space-y-2">
                    {request.items.map((item) => (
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
                          <span className={`font-bold ${item.remaining > 0 ? 'text-primary' : 'text-success'}`}>
                            {item.remaining}
                          </span>
                          <span className="text-gray-500"> / {item.requested}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t-2 border-gray-200 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivered:</span>
                      <span className="font-bold text-success">
                        {request.items.reduce((sum, item) => sum + item.delivered, 0)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
