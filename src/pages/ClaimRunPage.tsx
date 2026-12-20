// Claim a run page - Blanket Run 3-step style

import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { Donation, ShelterRequest, ItemType, ClaimFormData } from '@/types';
import { dataService } from '@/services';
import { validateClaimQuantity } from '@/services/logic/quantityLogic';
import { Button } from '@/components/Button';
import { formatItemType } from '@/utils/format';
import { getItemTypeIcon, characterIcon } from '@/utils/icons';

export function ClaimRunPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [donations, setDonations] = useState<Donation[]>([]);
  const [shelterRequests, setShelterRequests] = useState<ShelterRequest[]>([]);
  
  // New state for area selection
  const [selectedArea, setSelectedArea] = useState<string>('');
  const [showAreaSelection, setShowAreaSelection] = useState(true);

  const [selectedVolunteerId, setSelectedVolunteerId] = useState('');
  const [selectedDonationId, setSelectedDonationId] = useState('');
  const [selectedItemType, setSelectedItemType] = useState<ItemType | ''>('');
  const [quantity, setQuantity] = useState(1);
  const [selectedShelterId, setSelectedShelterId] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (location.state?.donationId) {
      setSelectedDonationId(location.state.donationId);
    }
  }, [location.state]);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [donationsData, sheltersData, volunteersData] = await Promise.all([
        dataService.getDonations(),
        dataService.getShelterRequests(),
        dataService.getVolunteers(),
      ]);
      setDonations(donationsData.filter(d => d.status !== 'Fully claimed'));
      setShelterRequests(sheltersData.filter(s => s.status !== 'Fulfilled'));
      
      if (volunteersData.length > 0) {
        setSelectedVolunteerId(volunteersData[0].id);
      }
    } catch (err) {
      setError('Failed to load data. Please refresh the page and try again.');
      if (import.meta.env.DEV) {
        console.error('Failed to load data:', err);
      }
    } finally {
      setLoading(false);
    }
  }

  const selectedDonation = donations.find(d => d.id === selectedDonationId);
  const availableItems = selectedDonation?.items.filter(item => item.available > 0) || [];
  const selectedItem = availableItems.find(item => item.type === selectedItemType);
  const maxQuantity = selectedItem?.available || 0;

  const matchingShelters = selectedItemType
    ? shelterRequests.filter(s => s.items.some(i => i.type === selectedItemType && i.remaining > 0))
    : [];
  
  // Get unique areas from donations
  const uniqueAreas = Array.from(new Set(donations.map(d => d.pickupArea))).sort();
  
  // Filter donations by selected area
  const filteredDonations = selectedArea 
    ? donations.filter(d => d.pickupArea === selectedArea)
    : donations;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!selectedVolunteerId) {
      setError('Please select volunteer (Step 1)');
      return;
    }
    if (!selectedDonationId || !selectedItemType || quantity <= 0) {
      setError('Please select a load and quantity');
      return;
    }
    if (!selectedShelterId) {
      setError('Please select a shelter');
      return;
    }

    const donation = donations.find(d => d.id === selectedDonationId);
    if (!donation) {
      setError('Selected donation not found');
      return;
    }

    const validation = validateClaimQuantity(donation, selectedItemType, quantity);
    if (!validation.valid) {
      setError(validation.error || 'Invalid quantity');
      return;
    }

    const claimData: ClaimFormData = {
      donationId: selectedDonationId,
      itemType: selectedItemType,
      quantity,
      shelterRequestId: selectedShelterId,
      volunteerId: selectedVolunteerId,
    };

    setSubmitting(true);
    try {
      const response = await dataService.createClaim(claimData);
      if (response.success) {
        navigate('/delivery');
      } else {
        setError(response.error || 'Failed to create claim. Please try again.');
      }
    } catch (err) {
      setError('An error occurred while creating the claim. Please try again.');
      if (import.meta.env.DEV) {
        console.error('Claim creation error:', err);
      }
    } finally {
      setSubmitting(false);
    }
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

  if (donations.length === 0 || shelterRequests.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="retro-card bg-white p-12 text-center">
          <img src={characterIcon} alt="No runs" className="w-24 h-24 object-contain mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-display font-bold mb-2">No runs available</h3>
          <p className="text-gray-600">
            {donations.length === 0 ? 'No donations available.' : 'No shelter requests available.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-5xl font-display font-black uppercase text-br-navy mb-2">
        BUILD YOUR RUN
      </h1>
      <p className="text-br-navy/70 mb-8">
        Choose one load and one shelter. Units are held for you once you claim.
      </p>

      {error && (
        <div className="retro-card bg-br-red/10 border-br-red text-br-red px-4 py-3 mb-6 font-medium">
          {error}
        </div>
      )}

      {/* Area Selection Step */}
      {showAreaSelection && !selectedArea ? (
        <div className="max-w-2xl mx-auto">
          <div className="retro-card bg-white p-8">
            <h2 className="text-3xl font-display font-black mb-6 text-center">Choose Destination</h2>
            <p className="text-gray-600 mb-6 text-center">Select an area to see available donations</p>
            
            <div className="grid grid-cols-1 gap-4">
              {uniqueAreas.map(area => (
                <button
                  key={area}
                  type="button"
                  onClick={() => {
                    setSelectedArea(area);
                    setShowAreaSelection(false);
                  }}
                  className="retro-card bg-br-blue/10 hover:bg-br-blue/20 p-5 text-left border-4 border-br-navy transition-colors"
                >
                  <div className="font-display font-bold text-xl">{area}</div>
                  <div className="text-sm text-gray-600 mt-1">
                    {donations.filter(d => d.pickupArea === area).length} donation{donations.filter(d => d.pickupArea === area).length !== 1 ? 's' : ''} available
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {/* Back to Area Selection Button */}
          {selectedArea && (
            <button
              type="button"
              onClick={() => {
                setSelectedArea('');
                setShowAreaSelection(true);
                setSelectedDonationId('');
                setSelectedItemType('');
                setSelectedShelterId('');
              }}
              className="retro-button bg-gray-200 hover:bg-gray-300 px-4 py-2 font-display text-xs uppercase mb-6"
            >
              ← Back to Choose Area
            </button>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
          {/* Step 1: Pick a load */}
          <div>
            <div className="text-xs font-display font-bold uppercase tracking-wide text-br-royal mb-2">
              STEP 1 OF 3
            </div>
            <h2 className="text-2xl font-display font-black mb-4">Pick a load</h2>

            {/* Show selected area in a box */}
            {selectedArea && (
              <div className="retro-card bg-br-blue/10 border-br-navy p-3 mb-4">
                <div className="text-xs uppercase font-bold text-gray-600 mb-1">Selected Area:</div>
                <div className="font-display font-bold text-lg">{selectedArea}</div>
              </div>
            )}

            <div className="space-y-3">
              {availableItems.length === 0 && filteredDonations.length > 0 && (
                <select
                  value={selectedDonationId}
                  onChange={(e) => {
                    setSelectedDonationId(e.target.value);
                    setSelectedItemType('');
                    setQuantity(1);
                  }}
                  className="w-full px-3 py-2 border-3 border-black bg-white mb-3"
                >
                  <option value="">Choose donation...</option>
                  {filteredDonations.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.donorName} · {d.pickupArea}
                    </option>
                  ))}
                </select>
              )}

              {availableItems.map(item => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => {
                    setSelectedItemType(item.type);
                    setQuantity(Math.min(1, item.available));
                    setSelectedShelterId('');
                  }}
                  className={`retro-card w-full p-4 text-left transition-colors ${
                    selectedItemType === item.type
                      ? 'bg-br-orange/20'
                      : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <img src={getItemTypeIcon(item.type)} alt={item.type} className="w-8 h-8 object-contain" />
                    <div className="flex-1">
                      <div className="font-bold">
                        {formatItemType(item.type)} · {item.available} left
                      </div>
                      <div className="text-sm text-gray-600">
                        {selectedDonation?.donorName} · {selectedDonation?.pickupArea}
                      </div>
                    </div>
                    {selectedItemType === item.type && (
                      <div className="retro-badge px-3 py-1 bg-br-orange text-xs font-display font-bold uppercase">
                        CHOSEN
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Pick a shelter */}
          <div>
            <div className="text-xs font-display font-bold uppercase tracking-wide text-br-royal mb-2">
              STEP 2 OF 3
            </div>
            <h2 className="text-2xl font-display font-black mb-4">Pick a shelter</h2>

            {!selectedItemType && (
              <div className="text-sm text-gray-600 italic">
                Select an item type first...
              </div>
            )}

            {selectedItemType && matchingShelters.length === 0 && (
              <div className="text-sm text-gray-600 italic">
                No shelters need {formatItemType(selectedItemType)}
              </div>
            )}

            {selectedItemType && (
              <div>
                <div className="text-sm mb-3">Matching your item:</div>
                <div className="space-y-3">
                  {matchingShelters.map(shelter => {
                    const item = shelter.items.find(i => i.type === selectedItemType);
                    return (
                      <button
                        key={shelter.id}
                        type="button"
                        onClick={() => setSelectedShelterId(shelter.id)}
                        className={`retro-card w-full p-4 text-left transition-colors ${
                          selectedShelterId === shelter.id
                            ? 'bg-br-green/20'
                            : 'bg-white hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <img src={getItemTypeIcon(selectedItemType)} alt={selectedItemType} className="w-8 h-8 object-contain" />
                          <div className="flex-1">
                            <div className="font-bold mb-1">{shelter.shelterName}</div>
                            <div className="text-sm text-gray-600">
                              Needs {item?.remaining} {formatItemType(selectedItemType)}, {item?.delivered} already on the way
                            </div>
                          </div>
                          {selectedShelterId === shelter.id && (
                            <div className="retro-badge px-3 py-1 bg-br-green text-xs font-display font-bold uppercase text-white">
                              CHOSEN
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Step 3: How many */}
          <div>
            <div className="text-xs font-display font-bold uppercase tracking-wide text-br-royal mb-2">
              STEP 3 OF 3
            </div>
            <h2 className="text-2xl font-display font-black mb-4">How many?</h2>

            {selectedItemType && (
              <div className="retro-card bg-white p-6">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-12 h-12 border-4 border-black font-display text-2xl font-bold disabled:opacity-30 hover:bg-gray-100"
                  >
                    −
                  </button>
                  <div className="text-6xl font-display font-black">{quantity}</div>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                    disabled={quantity >= maxQuantity}
                    className="w-12 h-12 border-4 border-black font-display text-2xl font-bold disabled:opacity-30 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
                <div className="text-center text-sm text-gray-600 mb-6">
                  Most you can take: {maxQuantity}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  disabled={submitting || !selectedShelterId}
                >
                  {submitting ? 'Claiming...' : 'Review claim'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </form>
      )}
    </div>
  );
}
