// Activity log page - complete audit trail

import { useState, useEffect } from 'react';
import type { ActivityLogEntry } from '@/types';
import { dataService } from '@/services';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Loading } from '@/components/Loading';
import { EmptyState } from '@/components/EmptyState';
import { formatDateTime, formatRelativeTime } from '@/utils/format';

const activityIcons: Record<ActivityLogEntry['type'], string> = {
  donation_created: '📦',
  donation_updated: '✏️',
  donation_deleted: '🗑️',
  shelter_request_created: '🏠',
  shelter_request_updated: '✏️',
  shelter_request_deleted: '🗑️',
  claim_created: '🚚',
  claim_cancelled: '❌',
  pickup_confirmed: '📦',
  delivery_completed: '✅',
};

const activityColors: Record<ActivityLogEntry['type'], 'primary' | 'success' | 'warning' | 'danger' | 'default'> = {
  donation_created: 'primary',
  donation_updated: 'default',
  donation_deleted: 'danger',
  shelter_request_created: 'primary',
  shelter_request_updated: 'default',
  shelter_request_deleted: 'danger',
  claim_created: 'warning',
  claim_cancelled: 'danger',
  pickup_confirmed: 'warning',
  delivery_completed: 'success',
};

export function ActivityLogPage() {
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState<ActivityLogEntry[]>([]);

  useEffect(() => {
    loadActivityLog();
  }, []);

  async function loadActivityLog() {
    setLoading(true);
    try {
      const data = await dataService.getActivityLog(100);
      setActivities(data);
    } catch (error) {
      console.error('Failed to load activity log:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <Loading message="Loading activity log..." />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wide mb-2">
          📊 Activity Log
        </h1>
        <p className="text-gray-300">
          Complete history of all actions in the system
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <Card variant="primary" className="text-center">
          <div className="text-2xl font-bold text-primary mb-1">
            {activities.filter(a => a.type.includes('created')).length}
          </div>
          <div className="text-xs text-gray-600 font-medium uppercase">Created</div>
        </Card>
        <Card variant="warning" className="text-center">
          <div className="text-2xl font-bold text-warning mb-1">
            {activities.filter(a => a.type === 'claim_created' || a.type === 'pickup_confirmed').length}
          </div>
          <div className="text-xs text-gray-600 font-medium uppercase">In Transit</div>
        </Card>
        <Card variant="success" className="text-center">
          <div className="text-2xl font-bold text-success mb-1">
            {activities.filter(a => a.type === 'delivery_completed').length}
          </div>
          <div className="text-xs text-gray-600 font-medium uppercase">Delivered</div>
        </Card>
        <Card variant="danger" className="text-center">
          <div className="text-2xl font-bold text-danger mb-1">
            {activities.filter(a => a.type.includes('cancelled') || a.type.includes('deleted')).length}
          </div>
          <div className="text-xs text-gray-600 font-medium uppercase">Cancelled</div>
        </Card>
      </div>

      {/* Activity List */}
      {activities.length === 0 ? (
        <Card>
          <EmptyState
            icon="📊"
            title="No Activity Yet"
            message="Activity will appear here as actions are taken in the system."
          />
        </Card>
      ) : (
        <Card>
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div key={activity.id}>
                {index > 0 && <div className="border-t-2 border-gray-200 my-4" />}
                
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-light border-2 border-gray-300 flex items-center justify-center text-2xl">
                      {activityIcons[activity.type]}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="text-sm font-medium text-dark">
                          {activity.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          by <span className="font-medium">{activity.actorName}</span>
                        </p>
                      </div>
                      <Badge 
                        variant={activityColors[activity.type]} 
                        size="sm"
                        className="flex-shrink-0"
                      >
                        {activity.type.replace(/_/g, ' ')}
                      </Badge>
                    </div>

                    {/* Timestamp */}
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span title={formatDateTime(activity.timestamp)}>
                        {formatRelativeTime(activity.timestamp)}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span>{formatDateTime(activity.timestamp)}</span>
                    </div>

                    {/* Details */}
                    {Object.keys(activity.details).length > 0 && (
                      <details className="mt-2">
                        <summary className="text-xs text-primary cursor-pointer hover:underline">
                          View details
                        </summary>
                        <div className="mt-2 text-xs bg-light p-2 rounded border border-gray-200">
                          <pre className="whitespace-pre-wrap font-mono">
                            {JSON.stringify(activity.details, null, 2)}
                          </pre>
                        </div>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
