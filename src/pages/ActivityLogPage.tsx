// Activity log page - Blanket Run style

import { useState, useEffect } from 'react';
import type { ActivityLogEntry } from '@/types';
import { dataService } from '@/services';
import { formatDateTime } from '@/utils/format';

export function ActivityLogPage() {
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState<ActivityLogEntry[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadActivityLog();
  }, []);

  async function loadActivityLog() {
    setLoading(true);
    try {
      const data = await dataService.getActivityLog(100);
      setActivities(data);
      setError('');
    } catch (error) {
      setError('Failed to load activity log. Please refresh the page and try again.');
      if (import.meta.env.DEV) {
        console.error('Failed to load activity log:', error);
      }
    } finally {
      setLoading(false);
    }
  }

  function getActionBadgeColor(type: ActivityLogEntry['type']): string {
    if (type.includes('claim') && type !== 'claim_cancelled') return 'bg-br-orange/20 text-br-orange border-br-orange';
    if (type.includes('pickup')) return 'bg-br-orange/20 text-br-orange border-br-orange';
    if (type.includes('delivery')) return 'bg-br-green/20 text-br-green border-br-green';
    if (type.includes('cancelled')) return 'bg-br-red/20 text-br-red border-br-red';
    return 'bg-gray-200 text-gray-700 border-gray-700';
  }

  function getActionLabel(type: ActivityLogEntry['type']): string {
    const labels: Record<string, string> = {
      'claim_created': 'CLAIMED',
      'pickup_confirmed': 'PICKED UP',
      'delivery_completed': 'DELIVERED',
      'claim_cancelled': 'CANCELLED',
      'donation_created': 'CREATED',
      'shelter_request_created': 'CREATED',
    };
    return labels[type] || type.replace(/_/g, ' ').toUpperCase();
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
    <div className="max-w-4xl mx-auto">
      {/* Error State */}
      {error && (
        <div className="bg-br-red/10 border-4 border-br-red text-br-red px-6 py-4 mb-6 font-display">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button
              onClick={() => loadActivityLog()}
              className="ml-4 bg-br-red text-white px-4 py-2 border-2 border-black font-bold uppercase text-sm hover:bg-opacity-90"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      <h1 className="text-4xl font-display font-black uppercase text-br-navy mb-2">
        Run log
      </h1>
      <p className="text-br-navy/70 mb-8">
        Who changed what, and when.
      </p>

      {activities.length === 0 ? (
        <div className="bg-white border-4 border-black p-12 text-center">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-display font-bold mb-2">No activity yet</h3>
          <p className="text-gray-600">Actions will appear here as they happen.</p>
        </div>
      ) : (
        <div className="bg-white border-4 border-black p-6">
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div key={activity.id}>
                {index > 0 && <div className="border-t-2 border-dashed border-gray-300 my-4" />}
                
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-bold text-gray-500">
                        {formatDateTime(activity.timestamp).split(',')[0].toUpperCase()},{' '}
                        {formatDateTime(activity.timestamp).split(',')[1].trim()}
                      </span>
                    </div>
                    <div className="text-sm mb-1">
                      <strong>{activity.actorName}</strong> {activity.description.replace(activity.actorName, '').trim()}
                    </div>
                  </div>
                  
                  <div className={`px-3 py-1 border-2 text-xs font-display font-bold uppercase whitespace-nowrap ${getActionBadgeColor(activity.type)}`}>
                    {getActionLabel(activity.type)}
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
