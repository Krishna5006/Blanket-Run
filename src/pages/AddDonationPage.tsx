// Add donation page - Blanket Run style

import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ItemType, DonationFormData } from '@/types';
import { dataService } from '@/services';
import { Button } from '@/components/Button';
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

  const [items, setItems] = useState<Array<{ type: ItemType; quantity: number }>>([
    { type: 'jackets', quantity: 0 },
  ]);

  function handleInputChange(field: string, value: string) {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  }

  function handleItemChange(index: number, field: 'type' | 'quantity', value: string | number) {
    const newItems = [...items];
    if (field === 'type') {
      newItems[index].type = value as ItemType;
    } else {
      newItems[index].quantity = typeof value === 'string' ? parseInt(value) || 0 : value;
    }
    setItems(newItems);
    setError('');
  }

  function addItemType() {
    const usedTypes = items.map(i => i.type);
    const availableType = ITEM_TYPES.find(t => !usedTypes.includes(t));
    if (availableType) {
      setItems([...items, { type: availableType, quantity: 0 }]);
    }
  }

  function removeItemType(index: number) {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    
    if (!formData.donorName.trim()) {
      setError('Your name is required');
      return;
    }
    if (!formData.donorPhone && !formData.donorEmail) {
      setError('Phone or email is required');
      return;
    }
    if (!formData.pickupArea.trim()) {
      setError('Area is required');
      return;
    }
    if (!formData.pickupAddress.trim()) {
      setError('Pickup address is required');
      return;
    }

    const selectedItems = items.filter(item => item.quantity > 0);
    if (selectedItems.length === 0) {
      setError('Please add at least one item with quantity');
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
        navigate('/donations');
      } else {
        setError(response.error || 'Failed to create donation. Please try again.');
      }
    } catch (err) {
      setError('An error occurred while creating the donation. Please try again.');
      if (import.meta.env.DEV) {
        console.error('Donation creation error:', err);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-display font-black uppercase text-br-navy mb-2">
        Drop your loot
      </h1>
      <p className="text-br-navy/70 mb-8">
        List what you can give. It stays at home until a volunteer collects it.
      </p>

      {error && (
        <div className="bg-br-red/10 border-3 border-br-red text-br-red px-4 py-3 mb-6 font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="bg-white border-4 border-black p-6 space-y-6">
          {/* Section 1 */}
          <div>
            <h2 className="font-display font-bold text-lg mb-4">1 · Who you are</h2>
            <div className="space-y-4">
              <Input
                label="Your name"
                value={formData.donorName}
                onChange={(e) => handleInputChange('donorName', e.target.value)}
                placeholder="Sample name"
                required
              />
              <Input
                label="Phone or email"
                value={formData.donorPhone || formData.donorEmail}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val.includes('@')) {
                    handleInputChange('donorEmail', val);
                    handleInputChange('donorPhone', '');
                  } else {
                    handleInputChange('donorPhone', val);
                    handleInputChange('donorEmail', '');
                  }
                }}
                placeholder="demo@example.com"
                helperText="Shown only to the volunteer on an active claim."
                required
              />
            </div>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="font-display font-bold text-lg mb-4">2 · Items</h2>
            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-1">
                    <label className="block text-sm font-bold mb-1">Item type</label>
                    <select
                      value={item.type}
                      onChange={(e) => handleItemChange(index, 'type', e.target.value)}
                      className="w-full px-3 py-2 border-3 border-black bg-white"
                    >
                      {ITEM_TYPES.map(type => (
                        <option key={type} value={type}>
                          {getItemTypeEmoji(type)} {formatItemType(type)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="w-24">
                    <label className="block text-sm font-bold mb-1">Quantity</label>
                    <input
                      type="number"
                      min="0"
                      value={item.quantity || ''}
                      onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                      className="w-full px-3 py-2 border-3 border-black text-center"
                      placeholder="2"
                    />
                  </div>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItemType(index)}
                      className="self-end px-3 py-2 border-3 border-black hover:bg-gray-100"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {items.length < ITEM_TYPES.length && (
                <button
                  type="button"
                  onClick={addItemType}
                  className="bg-white border-4 border-black px-5 py-2 font-display text-sm font-bold uppercase hover:bg-gray-100"
                >
                  + Add item type
                </button>
              )}
            </div>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="font-display font-bold text-lg mb-4">3 · Where</h2>
            <div className="space-y-4">
              <Input
                label="Area (public)"
                value={formData.pickupArea}
                onChange={(e) => handleInputChange('pickupArea', e.target.value)}
                placeholder="Maple Nagar"
                required
              />
              <Input
                label="Pickup address"
                value={formData.pickupAddress}
                onChange={(e) => handleInputChange('pickupAddress', e.target.value)}
                placeholder="12 Example Street"
                helperText="Hidden from public lists."
                required
              />
              <Textarea
                label="Notes (optional)"
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Anything a volunteer should know"
                rows={3}
              />
            </div>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            variant="primary"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Listing...' : 'List my items'}
          </Button>
        </div>
      </form>
    </div>
  );
}
