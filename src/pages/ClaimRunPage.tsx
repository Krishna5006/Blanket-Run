// Claim a run page - volunteers claim donations for delivery to shelters

import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { Donation, ShelterRequest, Volunteer, ItemType, ClaimFormData } from '@/types';
import { dataService } from '@/services';
import { validateClaimQuantity } from '@/services/logic/quantityLogic';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Select } from '@/components/Select';
import { Input } from '@/components/Input';
import { Loading } from '@/components/Loading';
import { EmptyState } from '@/components/EmptyState';
import { formatItemType, getItemTypeEmoji } from '@/utils/format';

export function ClaimRunPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [donations, setDonations] = useState<Donation[]>([]);
  const [shelterRequests, setShelterRequests] = useState<ShelterRequest[]>([]);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);

  const [selectedDonationId, setSelectedDonationId] = useState('');
  const [selectedItemType, setSelectedItemType] = useState<ItemType | ''>('');
  const [quantity, setQuantity] = useState('');
  const [selectedShelterId, setSelectedShelterId] = useState('');
  const [selectedVolunteerId, setSelectedVolunteerId] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    // Pre-select donation from navigation state
    if (location.state?.donationId) {
      setSelectedDonationId(location.state.donationId);
    }
  }, [location.state]);

  async function loadData() {
    setLoading(true);
    try {
      const [donationsData, sheltersData, volunteersData] = await Promise.all([
        dataService.getDonations(),
        dataService.getShelterRequests(),
        dataService.getVolunteers(),
      ]);
      setDonations(donationsData.filter(d => d.status !== 'Fully claimed'));
      setShelterRequests(sheltersData.filter(s => s.status !== 'Fulfilled'));
      setVolunteers(volunteersData);
      
      // Pre-select first volunteer
      if (volunteersData.length > 0) {
        setSelectedVolunteerId(volunteersData[0].id);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  const selectedDonation = donations.find(d => d.id === selectedDonationId);
  const availableItems = selectedDonation?.items.filter(item => item.available > 0) || [];
  const selectedItem = selectedDonation?.items.find(item => item.type === selectedItemType);
  const maxQuantity = selectedItem?.available || 0;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    // Validation
    if (!selectedVolunteerId) {
      setError('Please select a volunteer');
      return;
    }
    if (!selectedDonationId) {
      setError('Please select a donation');
      return;
    }
    if (!selectedItemType) {
      setError('Please select an item type');
      return;
    }
    if (!quantity || parseInt(quantity) <= 0) {
      setError('Please enter a valid quantity');
      return;
    }
    if (!selectedShelterId) {
      setError('Please select a destination shelter');
      return;
    }

    const donation = donations.find(d => d.id === selectedDonationId);
    if (!donation) {
      setError('Selected donation not found');
      return;
    }

    const validation = validateClaimQuantity(donation, selectedItemType, parseInt(quantity));
    if (!validation.valid) {
      setError(validation.error || 'Invalid quantity');
      return;
    }

    const claimData: ClaimFormData = {
      donationId: selectedDonationId,
      itemType: selectedItemType,
      quantity: parseInt(quantity),
      shelterRequestId: selectedShelterId,
      volunteerId: selectedVolunteerId,
    };

    setSubmitting(true);
    try {
      const response = await dataService.createClaim(claimData);
      if (response.success) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/delivery');
        }, 2000);
      } else {
        setError(response.error || 'Failed to create claim');
      }
    } catch (err) {
      setError('An error occurred while creating the claim');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <Loading message="Loading available donations..." />;
  }

  if (success) {
    return (
      <div className="max-w-3xl mx-auto">
        <Card variant="success">
          <div className="text-center py-8">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-success mb-2">Run Claimed Successfully!</h2>
            <p className="text-gray-600 mb-4">Redirecting to delivery status...</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wide mb-2">
          🚚 Claim a Run
        </h1>
        <p className="text-gray-300">
          Select items to pick up from a donor and deliver to a shelter
        </p>
      </div>

      {donations.length === 0 || shelterRequests.length === 0 ? (
        <Card>
          <EmptyState
            icon="🚚"
            title="No Runs Available"
            message={
              donations.length === 0
                ? 'No donations available for pickup at this time.'
                : 'No shelter requests available for delivery at this time.'
            }
            actionLabel="Go Home"
            onAction={() => navigate('/')}
          />
        </Card>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Volunteer Selection */}
            <Card variant="primary">
              <h2 className="text-xl font-bold text-dark uppercase mb-4">
                👤 Select Volunteer
              </h2>
              <Select
                label="Volunteer"
                value={selectedVolunteerId}
                onChange={(e) => setSelectedVolunteerId(e.target.value)}
                required
              >
                <option value="">Select a volunteer...</option>
                {volunteers.map((volunteer) => (
                  <option key={volunteer.id} value={volunteer.id}>
                    {volunteer.name}
                  </option>
                ))}
              </Select>
            </Card>

            {/* Pickup Selection */}
            <Card variant="primary">
              <h2 className="text-xl font-bold text-dark uppercase mb-4">
                📦 Select Pickup
              </h2>
              
              <div className="space-y-4">
                <Select
                  label="Donation"
                  value={selectedDonationId}
                  onChange={(e) => {
                    setSelectedDonationId(e.target.value);
                    setSelectedItemType('');
                    setQuantity('');
                  }}
                  required
                >
                  <option value="">Select a donation...</option>
                  {donations.map((donation) => (
                    <option key={donation.id} value={donation.id}>
                      {donation.donorName} - {donation.pickupArea}
                    </option>
                  ))}
                </Select>

                {selectedDonation && (
                  <div className="bg-light p-4 rounded-lg border-2 border-gray-200">
                    <div className="text-sm text-gray-600 mb-2">
                      <strong>Donor:</strong> {selectedDonation.donorName}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      <strong>Area:</strong> {selectedDonation.pickupArea}
                    </div>
                    {selectedDonation.notes && (
                      <div className="text-sm text-gray-600 italic">
                        "{selectedDonation.notes}"
                      </div>
                    )}
                  </div>
                )}

                {availableItems.length > 0 && (
                  <>
                    <Select
                      label="Item Type"
                      value={selectedItemType}
                      onChange={(e) => {
                        setSelectedItemType(e.target.value as ItemType);
                        setQuantity('');
                      }}
                      required
                    >
                      <option value="">Select item type...</option>
                      {availableItems.map((item) => (
                        <option key={item.type} value={item.type}>
                          {getItemTypeEmoji(item.type)} {formatItemType(item.type)} ({item.available} available)
                        </option>
                      ))}
                    </Select>

                    {selectedItemType && (
                      <Input
                        label="Quantity"
                        type="number"
                        min="1"
                        max={maxQuantity}
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        helperText={`Maximum: ${maxQuantity}`}
                        required
                      />
                    )}
                  </>
                )}
              </div>
            </Card>

            {/* Delivery Selection */}
            <Card variant="primary">
              <h2 className="text-xl font-bold text-dark uppercase mb-4">
                🏠 Select Destination
              </h2>
              
              <Select
                label="Shelter"
                value={selectedShelterId}
                onChange={(e) => setSelectedShelterId(e.target.value)}
                required
              >
                <option value="">Select a shelter...</option>
                {shelterRequests.map((shelter) => (
                  <option key={shelter.id} value={shelter.id}>
                    {shelter.shelterName} - {shelter.deliveryArea}
                  </option>
                ))}
              </Select>

              {selectedShelterId && (
                <div className="bg-light p-4 rounded-lg border-2 border-gray-200 mt-4">
                  {shelterRequests
                    .filter((s) => s.id === selectedShelterId)
                    .map((shelter) => (
                      <div key={shelter.id}>
                        <div className="text-sm text-gray-600 mb-2">
                          <strong>Shelter:</strong> {shelter.shelterName}
                        </div>
                        <div className="text-sm text-gray-600 mb-2">
                          <strong>Area:</strong> {shelter.deliveryArea}
                        </div>
                        {shelter.notes && (
                          <div className="text-sm text-gray-600 italic">
                            "{shelter.notes}"
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </Card>

            {/* Error Display */}
            {error && (
              <div className="bg-danger/10 border-2 border-danger text-danger px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Actions */}
            <Card>
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/')}
                  disabled={submitting}
                  fullWidth
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="success"
                  disabled={submitting}
                  fullWidth
                >
                  {submitting ? 'Creating Claim...' : '✓ Claim Run'}
                </Button>
              </div>
            </Card>
          </div>
        </form>
      )}
    </div>
  );
}
