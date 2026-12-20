// Load Sample Data Modal - Confirmation dialog

import { useState } from 'react';
import { Button } from './Button';

interface LoadSampleDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export function LoadSampleDataModal({ isOpen, onClose, onConfirm }: LoadSampleDataModalProps) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  async function handleConfirm() {
    setLoading(true);
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Failed to load sample data:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="retro-card bg-white p-8 max-w-md w-full">
        <h2 className="text-2xl font-display font-black uppercase text-br-navy mb-4">
          Load Sample Data?
        </h2>
        
        <p className="text-br-navy/80 mb-6">
          This will load demo donations, shelter requests, and claims to help you explore how Blanket Run works.
        </p>

        <div className="retro-card bg-br-orange/10 border-br-orange p-4 mb-6">
          <p className="text-sm text-br-navy/70 mb-2">
            <strong>Sample data includes:</strong>
          </p>
          <ul className="text-sm text-br-navy/70 space-y-1 ml-4">
            <li>• 3 donations with various items</li>
            <li>• 2 shelter requests</li>
            <li>• 1 active claim in progress</li>
            <li>• Activity log with recent actions</li>
          </ul>
        </div>

        <p className="text-xs text-br-navy/60 mb-6">
          Note: All sample data is marked as "(Sample)" and uses fictional contact information.
        </p>

        <div className="flex gap-3">
          <Button
            variant="primary"
            onClick={handleConfirm}
            disabled={loading}
            fullWidth
          >
            {loading ? 'Loading...' : 'Load Sample Data'}
          </Button>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
