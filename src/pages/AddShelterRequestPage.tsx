// Add shelter request page

import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ItemType, ShelterRequestFormData } from '@/types';
import { dataService } from '@/services';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Textarea } from '@/components/Textarea';
import { formatItemType, getItemTypeEmoji } from '@/utils/format';

const ITEM_TYPES: ItemType[] = ['jackets', 'blankets', 'sweaters', 'gloves', 'scarves', 'hats', 'socks'];

export function AddShelterRequestPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    shelterName: '',
    shelterEmail: '',
    shelterPhone: '',
    deliveryAddress: '',
    deliveryArea: '',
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
    if (!formData.shelterName.trim()) {
      setError('Shelter name is required');
      return;
    }
    if (!formData.shelterEmail.trim()) {
      setError('Email is required');
      return;
    }
    if (!formData.shelterPhone.trim()) {
      setError('Phone number is required');
      return;
    }
    if (!formData.deliveryAddress.trim()) {
      setError('Delivery address is required');
      return;
    }
    if (!formData.deliveryArea.trim()) {
      setError('Delivery area is required');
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

    const requestData: ShelterRequestFormData = {
      ...formData,
      items: selectedItems,
    };

    setLoading(true);
    try {
      const response = await dataService.createShelterRequest(requestData);
      if (response.success) {
        navigate('/shelters');
      } else {
        setError(response.error || 'Failed to create shelter request');
      }
    } catch (err) {
      setError('An error occurred while creating the request');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate('/shelters')}>
          ← Back
        </Button>
      </div>

      <Card variant="primary">
        <h1 className="text-3xl font-bold text-dark uppercase tracking-wide mb-2">
          🏠 Add Shelter Request
        </h1>
        <p className="text-gray-600 mb-6">
          Request winter clothing donations for your shelter
        </p>

        {error && (
          <div className="bg-danger/10 border-2 border-danger text-danger px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Shelter Information */}
          <div>
            <h2 className="text-lg font-bold text-dark uppercase mb-4 border-b-2 border-gray-200 pb-2">
              Shelter Information
            </h2>
            <div className="space-y-4">
              <Input
                label="Shelter Name"
                value={formData.shelterName}
                onChange={(e) => handleInputChange('shelterName', e.target.value)}
                placeholder="Hope Shelter"
                required
              />
              <Input
                label="Email"
                type="email"
                value={formData.shelterEmail}
                onChange={(e) => handleInputChange('shelterEmail', e.target.value)}
                placeholder="contact@shelter.org"
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                value={formData.shelterPhone}
                onChange={(e) => handleInputChange('shelterPhone', e.target.value)}
                placeholder="(555) 123-4567"
                required
              />
            </div>
          </div>

          {/* Delivery Location */}
          <div>
            <h2 className="text-lg font-bold text-dark uppercase mb-4 border-b-2 border-gray-200 pb-2">
              Delivery Location
            </h2>
            <div className="space-y-4">
              <Input
                label="Address"
                value={formData.deliveryAddress}
                onChange={(e) => handleInputChange('deliveryAddress', e.target.value)}
                placeholder="456 Elm Avenue"
                helperText="Contact details will only be shown to volunteers making deliveries"
                required
              />
              <Input
                label="Area / Neighborhood"
                value={formData.deliveryArea}
                onChange={(e) => handleInputChange('deliveryArea', e.target.value)}
                placeholder="Central District"
                helperText="Shown publicly to help volunteers plan routes"
                required
              />
            </div>
          </div>

          {/* Items Needed */}
          <div>
            <h2 className="text-lg font-bold text-dark uppercase mb-4 border-b-2 border-gray-200 pb-2">
              Items Needed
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
              placeholder="e.g., Accepting donations Monday-Friday 9 AM - 5 PM"
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/shelters')}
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
              {loading ? 'Creating...' : 'Create Request'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
