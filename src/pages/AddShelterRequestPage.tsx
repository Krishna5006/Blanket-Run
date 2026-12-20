// Add shelter request page - Blanket Run style

import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ItemType, ShelterRequestFormData } from '@/types';
import { dataService } from '@/services';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Textarea } from '@/components/Textarea';
import { formatItemType, getItemTypeEmoji } from '@/utils/format';
import { validateContactInfo, sanitizeName, sanitizeAddress, sanitizeText, validateQuantity } from '@/utils/validation';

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
    setError('');
    
    // Sanitize all inputs
    const sanitizedName = sanitizeName(formData.shelterName);
    const sanitizedEmail = formData.shelterEmail.trim();
    const sanitizedPhone = formData.shelterPhone.trim();
    const sanitizedAddress = sanitizeAddress(formData.deliveryAddress);
    const sanitizedArea = sanitizeText(formData.deliveryArea);
    const sanitizedNotes = sanitizeText(formData.notes || '');

    // Validate name
    if (!sanitizedName) {
      setError('Shelter name is required');
      return;
    }

    // Validate contact info
    const contactValidation = validateContactInfo(sanitizedEmail, sanitizedPhone);
    if (!contactValidation.valid) {
      setError(contactValidation.error || 'Invalid contact information');
      return;
    }

    // Validate area
    if (!sanitizedArea) {
      setError('Area is required');
      return;
    }

    // Validate address
    if (!sanitizedAddress) {
      setError('Drop-off address is required');
      return;
    }

    // Validate items and quantities
    const selectedItems = items.filter(item => item.quantity > 0);
    if (selectedItems.length === 0) {
      setError('Please add at least one item with quantity');
      return;
    }

    // Validate each item quantity
    for (const item of selectedItems) {
      const quantityValidation = validateQuantity(item.quantity);
      if (!quantityValidation.valid) {
        setError(`${formatItemType(item.type)}: ${quantityValidation.error}`);
        return;
      }
    }

    const requestData: ShelterRequestFormData = {
      shelterName: sanitizedName,
      shelterEmail: sanitizedEmail,
      shelterPhone: sanitizedPhone,
      deliveryAddress: sanitizedAddress,
      deliveryArea: sanitizedArea,
      notes: sanitizedNotes,
      items: selectedItems,
    };

    setLoading(true);
    try {
      const response = await dataService.createShelterRequest(requestData);
      if (response.success) {
        navigate('/shelters');
      } else {
        setError(response.error || 'Failed to create shelter request. Please try again.');
      }
    } catch (err) {
      setError('An error occurred while creating the request. Please try again.');
      if (import.meta.env.DEV) {
        console.error('Shelter request creation error:', err);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-display font-black uppercase text-br-navy mb-2">
        Post a quest
      </h1>
      <p className="text-br-navy/70 mb-8">
        Tell volunteers what your shelter needs this winter.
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
                label="Shelter name"
                value={formData.shelterName}
                onChange={(e) => handleInputChange('shelterName', e.target.value)}
                placeholder="Sample name"
                required
              />
              <Input
                label="Phone or email"
                value={formData.shelterPhone || formData.shelterEmail}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val.includes('@')) {
                    handleInputChange('shelterEmail', val);
                    handleInputChange('shelterPhone', '');
                  } else {
                    handleInputChange('shelterPhone', val);
                    handleInputChange('shelterEmail', '');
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
                value={formData.deliveryArea}
                onChange={(e) => handleInputChange('deliveryArea', e.target.value)}
                placeholder="Maple Nagar"
                required
              />
              <Input
                label="Drop-off address"
                value={formData.deliveryAddress}
                onChange={(e) => handleInputChange('deliveryAddress', e.target.value)}
                placeholder="12 Example Street"
                helperText="Shown only to the volunteer on an active claim."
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
            {loading ? 'Posting...' : 'Post request'}
          </Button>
        </div>
      </form>
    </div>
  );
}
