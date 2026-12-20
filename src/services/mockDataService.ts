// Mock data service for demo mode
// In-memory implementation with fictional sample data

import type {
  Donation,
  ShelterRequest,
  Claim,
  ActivityLogEntry,
  Volunteer,
  DonationFormData,
  ShelterRequestFormData,
  ClaimFormData,
  ApiResponse,
  ItemQuantity,
  ShelterRequestItem,
} from '@/types';
import type { DataService } from './dataService';
import {
  calculateDonationStatus,
  calculateShelterRequestStatus,
  validateClaimQuantity,
  updateDonationQuantitiesOnClaim,
  updateDonationQuantitiesOnPickup,
  updateDonationQuantitiesOnCancel,
  updateShelterRequestQuantitiesOnDelivery,
} from './logic/quantityLogic';
import { validateClaimTransition } from './logic/claimLogic';

// Sample data
const sampleVolunteers: Volunteer[] = [
  { id: 'v1', name: 'Alex Chen', email: 'alex@example.com', phone: '555-0101' },
  { id: 'v2', name: 'Maria Rodriguez', email: 'maria@example.com', phone: '555-0102' },
  { id: 'v3', name: 'James Wilson', email: 'james@example.com', phone: '555-0103' },
];

const sampleDonations: Donation[] = [
  {
    id: 'd1',
    donorName: 'Sarah Johnson (Sample)',
    donorEmail: 'sarah.sample@example.com',
    donorPhone: '555-1001',
    pickupAddress: '[Hidden until claimed]',
    pickupArea: 'Downtown',
    items: [
      { type: 'jackets', total: 10, available: 7, claimed: 3, pickedUp: 0 },
      { type: 'blankets', total: 15, available: 15, claimed: 0, pickedUp: 0 },
    ],
    notes: 'Available after 5 PM on weekdays',
    status: 'Partially claimed',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'd2',
    donorName: 'Michael Chang (Sample)',
    donorEmail: 'michael.sample@example.com',
    donorPhone: '555-1002',
    pickupAddress: '[Hidden until claimed]',
    pickupArea: 'Westside',
    items: [
      { type: 'jackets', total: 5, available: 5, claimed: 0, pickedUp: 0 },
      { type: 'gloves', total: 20, available: 20, claimed: 0, pickedUp: 0 },
      { type: 'hats', total: 15, available: 15, claimed: 0, pickedUp: 0 },
    ],
    notes: 'Lightly used, cleaned and ready',
    status: 'Available',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'd3',
    donorName: 'Emily Rodriguez (Sample)',
    donorEmail: 'emily.sample@example.com',
    donorPhone: '555-1003',
    pickupAddress: '[Hidden until claimed]',
    pickupArea: 'Eastside',
    items: [
      { type: 'blankets', total: 8, available: 8, claimed: 0, pickedUp: 0 },
      { type: 'sweaters', total: 12, available: 12, claimed: 0, pickedUp: 0 },
    ],
    status: 'Available',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
];

const sampleShelterRequests: ShelterRequest[] = [
  {
    id: 's1',
    shelterName: 'Hope Shelter (Sample)',
    shelterEmail: 'hope.sample@example.com',
    shelterPhone: '555-2001',
    deliveryAddress: '[Hidden until claimed]',
    deliveryArea: 'Central District',
    items: [
      { type: 'jackets', requested: 20, delivered: 0, remaining: 20 },
      { type: 'blankets', requested: 30, delivered: 0, remaining: 30 },
      { type: 'gloves', requested: 25, delivered: 0, remaining: 25 },
    ],
    notes: 'Urgent need for winter items',
    status: 'Open',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 's2',
    shelterName: 'Safe Haven House (Sample)',
    shelterEmail: 'safehaven.sample@example.com',
    shelterPhone: '555-2002',
    deliveryAddress: '[Hidden until claimed]',
    deliveryArea: 'Northside',
    items: [
      { type: 'jackets', requested: 15, delivered: 0, remaining: 15 },
      { type: 'hats', requested: 20, delivered: 0, remaining: 20 },
      { type: 'scarves', requested: 20, delivered: 0, remaining: 20 },
    ],
    notes: 'Accepting donations Monday-Friday 9 AM - 5 PM',
    status: 'Open',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const sampleClaims: Claim[] = [
  {
    id: 'c1',
    donationId: 'd1',
    shelterRequestId: 's1',
    volunteerId: 'v1',
    volunteerName: 'Alex Chen',
    itemType: 'jackets',
    quantity: 3,
    status: 'Claimed',
    donorName: 'Sarah Johnson (Sample)',
    donorPhone: '555-1001',
    donorEmail: 'sarah.sample@example.com',
    pickupAddress: '123 Oak Street, Apt 4B',
    pickupArea: 'Downtown',
    shelterName: 'Hope Shelter (Sample)',
    shelterPhone: '555-2001',
    shelterEmail: 'hope.sample@example.com',
    deliveryAddress: '456 Elm Avenue',
    deliveryArea: 'Central District',
    claimedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
];

const sampleActivityLog: ActivityLogEntry[] = [
  {
    id: 'a1',
    type: 'donation_created',
    actorId: 'donor1',
    actorName: 'Sarah Johnson',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    details: { donationId: 'd1' },
    description: 'Sarah Johnson created a donation listing (10 jackets, 15 blankets)',
  },
  {
    id: 'a2',
    type: 'shelter_request_created',
    actorId: 'shelter1',
    actorName: 'Hope Shelter',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    details: { shelterRequestId: 's1' },
    description: 'Hope Shelter created a request (20 jackets, 30 blankets, 25 gloves)',
  },
  {
    id: 'a3',
    type: 'claim_created',
    actorId: 'v1',
    actorName: 'Alex Chen',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    details: { claimId: 'c1', itemType: 'jackets', quantity: 3 },
    description: 'Alex Chen claimed 3 jackets from Sarah Johnson for Hope Shelter',
  },
];

class MockDataService implements DataService {
  private donations: Donation[] = [];
  private shelterRequests: ShelterRequest[] = [];
  private claims: Claim[] = [];
  private activityLog: ActivityLogEntry[] = [];
  private volunteers: Volunteer[] = JSON.parse(JSON.stringify(sampleVolunteers));
  private sampleDataLoaded: boolean = false;
  
  private readonly STORAGE_KEY = 'blanket-run-sample-data-loaded';

  constructor() {
    // Check localStorage - if data was loaded before, load it again
    const loaded = localStorage.getItem(this.STORAGE_KEY);
    if (loaded === 'true') {
      this.sampleDataLoaded = true;
      this.donations = JSON.parse(JSON.stringify(sampleDonations));
      this.shelterRequests = JSON.parse(JSON.stringify(sampleShelterRequests));
      this.claims = JSON.parse(JSON.stringify(sampleClaims));
      this.activityLog = JSON.parse(JSON.stringify(sampleActivityLog));
    }
    // Otherwise start fresh with empty arrays (00 everywhere)
  }

  // Helper to simulate API delay (disabled for instant loading)
  private async delay(ms: number = 0): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Donations
  async getDonations(): Promise<Donation[]> {
    await this.delay();
    return [...this.donations];
  }

  async getDonation(id: string): Promise<Donation | null> {
    await this.delay();
    return this.donations.find(d => d.id === id) || null;
  }

  async createDonation(data: DonationFormData): Promise<ApiResponse<Donation>> {
    await this.delay();
    
    const items: ItemQuantity[] = data.items.map(item => ({
      type: item.type,
      total: item.quantity,
      available: item.quantity,
      claimed: 0,
      pickedUp: 0,
    }));

    const donation: Donation = {
      id: `d${Date.now()}`,
      donorName: data.donorName,
      donorEmail: data.donorEmail,
      donorPhone: data.donorPhone,
      pickupAddress: data.pickupAddress,
      pickupArea: data.pickupArea,
      items,
      notes: data.notes,
      status: 'Available',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.donations.unshift(donation);

    await this.createActivityLog({
      type: 'donation_created',
      actorId: 'donor',
      actorName: data.donorName,
      timestamp: new Date().toISOString(),
      details: { donationId: donation.id },
      description: `${data.donorName} created a donation listing`,
    });

    return { success: true, data: donation };
  }

  async updateDonation(id: string, data: Partial<Donation>): Promise<ApiResponse<Donation>> {
    await this.delay();
    
    const index = this.donations.findIndex(d => d.id === id);
    if (index === -1) {
      return { success: false, error: 'Donation not found' };
    }

    this.donations[index] = {
      ...this.donations[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return { success: true, data: this.donations[index] };
  }

  async deleteDonation(id: string): Promise<ApiResponse<void>> {
    await this.delay();
    
    const index = this.donations.findIndex(d => d.id === id);
    if (index === -1) {
      return { success: false, error: 'Donation not found' };
    }

    const donation = this.donations[index];
    this.donations.splice(index, 1);

    await this.createActivityLog({
      type: 'donation_deleted',
      actorId: 'donor',
      actorName: donation.donorName,
      timestamp: new Date().toISOString(),
      details: { donationId: id },
      description: `${donation.donorName} deleted a donation listing`,
    });

    return { success: true };
  }

  // Shelter Requests
  async getShelterRequests(): Promise<ShelterRequest[]> {
    await this.delay();
    return [...this.shelterRequests];
  }

  async getShelterRequest(id: string): Promise<ShelterRequest | null> {
    await this.delay();
    return this.shelterRequests.find(s => s.id === id) || null;
  }

  async createShelterRequest(data: ShelterRequestFormData): Promise<ApiResponse<ShelterRequest>> {
    await this.delay();
    
    const items: ShelterRequestItem[] = data.items.map(item => ({
      type: item.type,
      requested: item.quantity,
      delivered: 0,
      remaining: item.quantity,
    }));

    const shelterRequest: ShelterRequest = {
      id: `s${Date.now()}`,
      shelterName: data.shelterName,
      shelterEmail: data.shelterEmail,
      shelterPhone: data.shelterPhone,
      deliveryAddress: data.deliveryAddress,
      deliveryArea: data.deliveryArea,
      items,
      notes: data.notes,
      status: 'Open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.shelterRequests.unshift(shelterRequest);

    await this.createActivityLog({
      type: 'shelter_request_created',
      actorId: 'shelter',
      actorName: data.shelterName,
      timestamp: new Date().toISOString(),
      details: { shelterRequestId: shelterRequest.id },
      description: `${data.shelterName} created a shelter request`,
    });

    return { success: true, data: shelterRequest };
  }

  async updateShelterRequest(id: string, data: Partial<ShelterRequest>): Promise<ApiResponse<ShelterRequest>> {
    await this.delay();
    
    const index = this.shelterRequests.findIndex(s => s.id === id);
    if (index === -1) {
      return { success: false, error: 'Shelter request not found' };
    }

    this.shelterRequests[index] = {
      ...this.shelterRequests[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return { success: true, data: this.shelterRequests[index] };
  }

  async deleteShelterRequest(id: string): Promise<ApiResponse<void>> {
    await this.delay();
    
    const index = this.shelterRequests.findIndex(s => s.id === id);
    if (index === -1) {
      return { success: false, error: 'Shelter request not found' };
    }

    const request = this.shelterRequests[index];
    this.shelterRequests.splice(index, 1);

    await this.createActivityLog({
      type: 'shelter_request_deleted',
      actorId: 'shelter',
      actorName: request.shelterName,
      timestamp: new Date().toISOString(),
      details: { shelterRequestId: id },
      description: `${request.shelterName} deleted a shelter request`,
    });

    return { success: true };
  }

  // Claims
  async getClaims(): Promise<Claim[]> {
    await this.delay();
    return [...this.claims];
  }

  async getClaim(id: string): Promise<Claim | null> {
    await this.delay();
    return this.claims.find(c => c.id === id) || null;
  }

  async getClaimsByVolunteer(volunteerId: string): Promise<Claim[]> {
    await this.delay();
    return this.claims.filter(c => c.volunteerId === volunteerId);
  }

  async createClaim(data: ClaimFormData): Promise<ApiResponse<Claim>> {
    await this.delay();
    
    const donation = await this.getDonation(data.donationId);
    if (!donation) {
      return { success: false, error: 'Donation not found' };
    }

    const shelterRequest = await this.getShelterRequest(data.shelterRequestId);
    if (!shelterRequest) {
      return { success: false, error: 'Shelter request not found' };
    }

    // Use provided volunteer name or fall back to looking it up
    let volunteerName = data.volunteerName;
    if (!volunteerName) {
      const volunteer = await this.getVolunteer(data.volunteerId);
      if (!volunteer) {
        return { success: false, error: 'Volunteer not found' };
      }
      volunteerName = volunteer.name;
    }

    // Validate quantity
    const validation = validateClaimQuantity(donation, data.itemType, data.quantity);
    if (!validation.valid) {
      return { success: false, error: validation.error };
    }

    // Create claim
    const claim: Claim = {
      id: `c${Date.now()}`,
      donationId: data.donationId,
      shelterRequestId: data.shelterRequestId,
      volunteerId: data.volunteerId,
      volunteerName: volunteerName,
      itemType: data.itemType,
      quantity: data.quantity,
      status: 'Claimed',
      donorName: donation.donorName,
      donorPhone: donation.donorPhone,
      donorEmail: donation.donorEmail,
      pickupAddress: donation.pickupAddress,
      pickupArea: donation.pickupArea,
      shelterName: shelterRequest.shelterName,
      shelterPhone: shelterRequest.shelterPhone,
      shelterEmail: shelterRequest.shelterEmail,
      deliveryAddress: shelterRequest.deliveryAddress,
      deliveryArea: shelterRequest.deliveryArea,
      claimedAt: new Date().toISOString(),
    };

    this.claims.unshift(claim);

    // Update donation quantities
    const updatedItems = updateDonationQuantitiesOnClaim(donation, data.itemType, data.quantity);
    const updatedStatus = calculateDonationStatus(updatedItems);
    await this.updateDonation(data.donationId, { items: updatedItems, status: updatedStatus });

    // Log activity
    await this.createActivityLog({
      type: 'claim_created',
      actorId: data.volunteerId,
      actorName: volunteerName,
      timestamp: new Date().toISOString(),
      details: {
        claimId: claim.id,
        itemType: data.itemType,
        quantity: data.quantity,
        donationId: data.donationId,
        shelterRequestId: data.shelterRequestId,
      },
      description: `${volunteerName} claimed ${data.quantity} ${data.itemType} from ${donation.donorName} for ${shelterRequest.shelterName}`,
    });

    return { success: true, data: claim };
  }

  async updateClaimStatus(id: string, newStatus: 'Picked up' | 'Delivered' | 'Cancelled'): Promise<ApiResponse<Claim>> {
    await this.delay();
    
    const claim = await this.getClaim(id);
    if (!claim) {
      return { success: false, error: 'Claim not found' };
    }

    // Validate transition
    const validation = validateClaimTransition(claim.status, newStatus);
    if (!validation.valid) {
      return { success: false, error: validation.error };
    }

    // Update claim
    const now = new Date().toISOString();
    const updates: Partial<Claim> = { status: newStatus };

    if (newStatus === 'Picked up') {
      updates.pickedUpAt = now;
      
      // Update donation quantities (move from claimed to picked up)
      const donation = await this.getDonation(claim.donationId);
      if (donation) {
        const updatedItems = updateDonationQuantitiesOnPickup(donation, claim.itemType, claim.quantity);
        const updatedStatus = calculateDonationStatus(updatedItems);
        await this.updateDonation(claim.donationId, { items: updatedItems, status: updatedStatus });
      }

      await this.createActivityLog({
        type: 'pickup_confirmed',
        actorId: claim.volunteerId,
        actorName: claim.volunteerName,
        timestamp: now,
        details: {
          claimId: id,
          itemType: claim.itemType,
          quantity: claim.quantity,
        },
        description: `${claim.volunteerName} confirmed pickup of ${claim.quantity} ${claim.itemType}`,
      });
    } else if (newStatus === 'Delivered') {
      updates.deliveredAt = now;
      
      // Update shelter request quantities
      const shelterRequest = await this.getShelterRequest(claim.shelterRequestId);
      if (shelterRequest) {
        const updatedItems = updateShelterRequestQuantitiesOnDelivery(
          shelterRequest,
          claim.itemType,
          claim.quantity
        );
        const updatedStatus = calculateShelterRequestStatus(updatedItems);
        await this.updateShelterRequest(claim.shelterRequestId, { 
          items: updatedItems, 
          status: updatedStatus 
        });
      }

      await this.createActivityLog({
        type: 'delivery_completed',
        actorId: claim.volunteerId,
        actorName: claim.volunteerName,
        timestamp: now,
        details: {
          claimId: id,
          itemType: claim.itemType,
          quantity: claim.quantity,
        },
        description: `${claim.volunteerName} delivered ${claim.quantity} ${claim.itemType} to ${claim.shelterName}`,
      });
    } else if (newStatus === 'Cancelled') {
      updates.cancelledAt = now;
      
      // Return quantity to donation
      const donation = await this.getDonation(claim.donationId);
      if (donation) {
        const updatedItems = updateDonationQuantitiesOnCancel(donation, claim.itemType, claim.quantity);
        const updatedStatus = calculateDonationStatus(updatedItems);
        await this.updateDonation(claim.donationId, { items: updatedItems, status: updatedStatus });
      }

      await this.createActivityLog({
        type: 'claim_cancelled',
        actorId: claim.volunteerId,
        actorName: claim.volunteerName,
        timestamp: now,
        details: {
          claimId: id,
          itemType: claim.itemType,
          quantity: claim.quantity,
        },
        description: `${claim.volunteerName} cancelled claim for ${claim.quantity} ${claim.itemType}`,
      });
    }

    const index = this.claims.findIndex(c => c.id === id);
    if (index !== -1) {
      this.claims[index] = { ...this.claims[index], ...updates };
    }

    return { success: true, data: this.claims[index] };
  }

  // Activity Log
  async getActivityLog(limit: number = 50): Promise<ActivityLogEntry[]> {
    await this.delay();
    return this.activityLog.slice(0, limit);
  }

  async createActivityLog(entry: Omit<ActivityLogEntry, 'id'>): Promise<void> {
    const logEntry: ActivityLogEntry = {
      id: `a${Date.now()}`,
      ...entry,
    };
    this.activityLog.unshift(logEntry);
  }

  // Volunteers
  async getVolunteers(): Promise<Volunteer[]> {
    await this.delay();
    return [...this.volunteers];
  }

  async getVolunteer(id: string): Promise<Volunteer | null> {
    await this.delay();
    return this.volunteers.find(v => v.id === id) || null;
  }

  // Sample Data Management
  async loadSampleData(): Promise<ApiResponse<void>> {
    if (this.sampleDataLoaded) {
      return { success: false, error: 'Sample data already loaded' };
    }

    this.donations = JSON.parse(JSON.stringify(sampleDonations));
    this.shelterRequests = JSON.parse(JSON.stringify(sampleShelterRequests));
    this.claims = JSON.parse(JSON.stringify(sampleClaims));
    this.activityLog = JSON.parse(JSON.stringify(sampleActivityLog));
    this.sampleDataLoaded = true;
    
    // Persist the state
    localStorage.setItem(this.STORAGE_KEY, 'true');

    return { success: true };
  }

  async clearAllData(): Promise<ApiResponse<void>> {
    this.donations = [];
    this.shelterRequests = [];
    this.claims = [];
    this.activityLog = [];
    this.sampleDataLoaded = false;
    
    // Clear the persisted state - critical for fresh start
    localStorage.removeItem(this.STORAGE_KEY);

    return { success: true };
  }

  isSampleDataLoaded(): boolean {
    // Check localStorage to persist state across refreshes
    const loaded = localStorage.getItem(this.STORAGE_KEY);
    return loaded === 'true';
  }
}

export const mockDataService = new MockDataService();
