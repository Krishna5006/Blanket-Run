// Add donation page

import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ItemType, DonationFormData } from '@/types';
import { dataService } from '@/services';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Textarea } from '@/components/Textarea';
import { formatItemType, getItemTypeEmoji } from '@/utils/format';

const ITEM_TYPES: ItemType[] = ['jackets', 'blankets', 'sweaters', 'gloves', 'scarves', 'hats', 'socks'];

export function AddDonationPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    donorName: '',
    donorEmail: '',
    donorPhone: '',
    pickupAddress: '',
    pickupArea: '',
    notes: '',
  });

  const [items, setItems] = useState<Record<ItemType, number>>(
    ITEM_TYPES.reduce((acc, type) => ({ ...acc, [type]: 0 }), {} as Record<ItemType, number>)
  );

  function handleInputChange(field: string, value: string) {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  }

  function handleItemChange(type: ItemType, value: string) {
    const quantity = parseInt(value) || 0;
    setItems(prev => ({ ...prev, [type]: Math.max(0, quantity) }));
    setError('');
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    
    // Validation
    if (!formData.donorName.trim()) {
      setError('Donor name is required');
      return;
    }
    if (!formData.donorEmail.trim()) {
      setError('Email is required');
      return;
    }
    if (!formData.donorPhone.trim()) {
      setError('Phone number is required');
      return;
    }
    if (!formData.pickupAddress.trim()) {
      setError('Pickup address is required');
      return;
    }
    if (!formData.pickupArea.trim()) {
      setError('Pickup area is required');
      return;
    }

    const selectedItems = ITEM_TYPES.filter(type => items[type] > 0).map(type => ({
      type,
      quantity: items[type],
    }));

    if (selectedItems.length === 0) {
      setError('Please add at least one item type with quantity');
      return;
    }

    const donationData: DonationFormData = {
      ...formData,
      items: selectedItems,
    };

    setLoading(true);
    try {
      const response = await dataService.createDonation(donationData);
      if (response.success) {
        navigate('/');
      } else {
        setError(response.error || 'Failed to create donation');
      }
    } catch (err) {
      setError('An error occurred while creating the donation');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate('/')}>
          ← Back
        </Button>
      </div>

      <Card variant="primary">
        <h1 className="text-3xl font-bold text-dark uppercase tracking-wide mb-2">
          📦 Add Donation
        </h1>
        <p className="text-gray-600 mb-6">
          List winter clothing available for pickup from your location
        </p>

        {error && (
          <div className="bg-danger/10 border-2 border-danger text-danger px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Donor Information */}
          <div>
            <h2 className="text-lg font-bold text-dark uppercase mb-4 border-b-2 border-gray-200 pb-2">
              Donor Information
            </h2>
            <div className="space-y-4">
              <Input
                label="Your Name"
                value={formData.donorName}
                onChange={(e) => handleInputChange('donorName', e.target.value)}
                placeholder="John Doe"
                required
              />
              <Input
                label="Email"
                type="email"
                value={formData.donorEmail}
                onChange={(e) => handleInputChange('donorEmail', e.target.value)}
                placeholder="john@example.com"
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                value={formData.donorPhone}
                onChange={(e) => handleInputChange('donorPhone', e.target.value)}
                placeholder="(555) 123-4567"
                required
              />
            </div>
          </div>

          {/* Pickup Location */}
          <div>
            <h2 className="text-lg font-bold text-dark uppercase mb-4 border-b-2 border-gray-200 pb-2">
              Pickup Location
            </h2>
            <div className="space-y-4">
              <Input
                label="Address"
                value={formData.pickupAddress}
                onChange={(e) => handleInputChange('pickupAddress', e.target.value)}
                placeholder="123 Main Street, Apt 4B"
                helperText="Contact details will only be shown to volunteers who claim your items"
                required
              />
              <Input
                label="Area / Neighborhood"
                value={formData.pickupArea}
                onChange={(e) => handleInputChange('pickupArea', e.target.value)}
                placeholder="Downtown"
                helperText="Shown publicly to help volunteers plan routes"
                required
              />
            </div>
          </div>

          {/* Items */}
          <div>
            <h2 className="text-lg font-bold text-dark uppercase mb-4 border-b-2 border-gray-200 pb-2">
              Items Available
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ITEM_TYPES.map((type) => (
                <div key={type} className="flex items-center gap-3 bg-light p-3 rounded-lg border-2 border-gray-200">
                  <span className="text-2xl">{getItemTypeEmoji(type)}</span>
                  <div className="flex-1">
                    <label className="text-sm font-bold text-dark uppercase block mb-1">
                      {formatItemType(type)}
                    </label>
                    <Input
                      type="number"
                      min="0"
                      value={items[type] || ''}
                      onChange={(e) => handleItemChange(type, e.target.value)}
                      placeholder="0"
                      className="text-center"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <h2 className="text-lg font-bold text-dark uppercase mb-4 border-b-2 border-gray-200 pb-2">
              Additional Notes (Optional)
            </h2>
            <Textarea
              label="Notes"
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              placeholder="e.g., Available after 5 PM on weekdays, ring doorbell twice"
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/')}
              disabled={loading}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              fullWidth
            >
              {loading ? 'Creating...' : 'Create Donation'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
