// AWS Data Service - DynamoDB implementation
// Using AWS SDK v3 for direct DynamoDB operations

import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, GetCommand, ScanCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import type { DataService } from './dataService';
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

// Initialize DynamoDB Client
const client = new DynamoDBClient({
  region: import.meta.env.VITE_AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID || '',
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '',
  },
});

const docClient = DynamoDBDocumentClient.from(client);

// Table names
const TABLES = {
  DONATIONS: 'BlanketRun-Donations',
  SHELTERS: 'BlanketRun-ShelterRequests',
  CLAIMS: 'BlanketRun-Claims',
  ACTIVITY: 'BlanketRun-ActivityLog',
};

// Sample volunteers (can be moved to DynamoDB later)
const sampleVolunteers: Volunteer[] = [
  { id: 'v1', name: 'Alex Chen', email: 'alex@example.com', phone: '555-0101' },
  { id: 'v2', name: 'Maria Rodriguez', email: 'maria@example.com', phone: '555-0102' },
  { id: 'v3', name: 'James Wilson', email: 'james@example.com', phone: '555-0103' },
];

class AwsDataService implements DataService {
  // Donations
  async getDonations(): Promise<Donation[]> {
    try {
      const command = new ScanCommand({
        TableName: TABLES.DONATIONS,
      });
      const response = await docClient.send(command);
      return (response.Items || []) as Donation[];
    } catch (error) {
      console.error('Error fetching donations:', error);
      throw new Error('Failed to fetch donations');
    }
  }

  async getDonation(id: string): Promise<Donation | null> {
    try {
      const command = new GetCommand({
        TableName: TABLES.DONATIONS,
        Key: { id },
      });
      const response = await docClient.send(command);
      return (response.Item as Donation) || null;
    } catch (error) {
      console.error('Error fetching donation:', error);
      return null;
    }
  }

  async createDonation(data: DonationFormData): Promise<ApiResponse<Donation>> {
    try {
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

      const command = new PutCommand({
        TableName: TABLES.DONATIONS,
        Item: donation,
      });

      await docClient.send(command);

      await this.createActivityLog({
        type: 'donation_created',
        actorId: 'donor',
        actorName: data.donorName,
        timestamp: new Date().toISOString(),
        details: { donationId: donation.id },
        description: `${data.donorName} created a donation listing`,
      });

      return { success: true, data: donation };
    } catch (error) {
      console.error('Error creating donation:', error);
      return { success: false, error: 'Failed to create donation' };
    }
  }

  async updateDonation(id: string, data: Partial<Donation>): Promise<ApiResponse<Donation>> {
    try {
      const existing = await this.getDonation(id);
      if (!existing) {
        return { success: false, error: 'Donation not found' };
      }

      const updated = {
        ...existing,
        ...data,
        updatedAt: new Date().toISOString(),
      };

      const command = new PutCommand({
        TableName: TABLES.DONATIONS,
        Item: updated,
      });

      await docClient.send(command);
      return { success: true, data: updated };
    } catch (error) {
      console.error('Error updating donation:', error);
      return { success: false, error: 'Failed to update donation' };
    }
  }

  async deleteDonation(id: string): Promise<ApiResponse<void>> {
    try {
      const command = new DeleteCommand({
        TableName: TABLES.DONATIONS,
        Key: { id },
      });

      await docClient.send(command);
      return { success: true };
    } catch (error) {
      console.error('Error deleting donation:', error);
      return { success: false, error: 'Failed to delete donation' };
    }
  }

  // Shelter Requests
  async getShelterRequests(): Promise<ShelterRequest[]> {
    try {
      const command = new ScanCommand({
        TableName: TABLES.SHELTERS,
      });
      const response = await docClient.send(command);
      return (response.Items || []) as ShelterRequest[];
    } catch (error) {
      console.error('Error fetching shelter requests:', error);
      throw new Error('Failed to fetch shelter requests');
    }
  }

  async getShelterRequest(id: string): Promise<ShelterRequest | null> {
    try {
      const command = new GetCommand({
        TableName: TABLES.SHELTERS,
        Key: { id },
      });
      const response = await docClient.send(command);
      return (response.Item as ShelterRequest) || null;
    } catch (error) {
      console.error('Error fetching shelter request:', error);
      return null;
    }
  }

  async createShelterRequest(data: ShelterRequestFormData): Promise<ApiResponse<ShelterRequest>> {
    try {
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

      const command = new PutCommand({
        TableName: TABLES.SHELTERS,
        Item: shelterRequest,
      });

      await docClient.send(command);

      await this.createActivityLog({
        type: 'shelter_request_created',
        actorId: 'shelter',
        actorName: data.shelterName,
        timestamp: new Date().toISOString(),
        details: { shelterRequestId: shelterRequest.id },
        description: `${data.shelterName} created a shelter request`,
      });

      return { success: true, data: shelterRequest };
    } catch (error) {
      console.error('Error creating shelter request:', error);
      return { success: false, error: 'Failed to create shelter request' };
    }
  }

  async updateShelterRequest(id: string, data: Partial<ShelterRequest>): Promise<ApiResponse<ShelterRequest>> {
    try {
      const existing = await this.getShelterRequest(id);
      if (!existing) {
        return { success: false, error: 'Shelter request not found' };
      }

      const updated = {
        ...existing,
        ...data,
        updatedAt: new Date().toISOString(),
      };

      const command = new PutCommand({
        TableName: TABLES.SHELTERS,
        Item: updated,
      });

      await docClient.send(command);
      return { success: true, data: updated };
    } catch (error) {
      console.error('Error updating shelter request:', error);
      return { success: false, error: 'Failed to update shelter request' };
    }
  }

  async deleteShelterRequest(id: string): Promise<ApiResponse<void>> {
    try {
      const command = new DeleteCommand({
        TableName: TABLES.SHELTERS,
        Key: { id },
      });

      await docClient.send(command);
      return { success: true };
    } catch (error) {
      console.error('Error deleting shelter request:', error);
      return { success: false, error: 'Failed to delete shelter request' };
    }
  }

  // Claims
  async getClaims(): Promise<Claim[]> {
    try {
      const command = new ScanCommand({
        TableName: TABLES.CLAIMS,
      });
      const response = await docClient.send(command);
      return (response.Items || []) as Claim[];
    } catch (error) {
      console.error('Error fetching claims:', error);
      throw new Error('Failed to fetch claims');
    }
  }

  async getClaim(id: string): Promise<Claim | null> {
    try {
      const command = new GetCommand({
        TableName: TABLES.CLAIMS,
        Key: { id },
      });
      const response = await docClient.send(command);
      return (response.Item as Claim) || null;
    } catch (error) {
      console.error('Error fetching claim:', error);
      return null;
    }
  }

  async getClaimsByVolunteer(volunteerId: string): Promise<Claim[]> {
    try {
      const allClaims = await this.getClaims();
      return allClaims.filter(c => c.volunteerId === volunteerId);
    } catch (error) {
      console.error('Error fetching claims by volunteer:', error);
      return [];
    }
  }

  async createClaim(data: ClaimFormData): Promise<ApiResponse<Claim>> {
    try {
      const donation = await this.getDonation(data.donationId);
      if (!donation) {
        return { success: false, error: 'Donation not found' };
      }

      const shelterRequest = await this.getShelterRequest(data.shelterRequestId);
      if (!shelterRequest) {
        return { success: false, error: 'Shelter request not found' };
      }

      const volunteer = await this.getVolunteer(data.volunteerId);
      if (!volunteer) {
        return { success: false, error: 'Volunteer not found' };
      }

      const validation = validateClaimQuantity(donation, data.itemType, data.quantity);
      if (!validation.valid) {
        return { success: false, error: validation.error };
      }

      const claim: Claim = {
        id: `c${Date.now()}`,
        donationId: data.donationId,
        shelterRequestId: data.shelterRequestId,
        volunteerId: data.volunteerId,
        volunteerName: volunteer.name,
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

      const command = new PutCommand({
        TableName: TABLES.CLAIMS,
        Item: claim,
      });

      await docClient.send(command);

      // Update donation quantities
      const updatedItems = updateDonationQuantitiesOnClaim(donation, data.itemType, data.quantity);
      const updatedStatus = calculateDonationStatus(updatedItems);
      await this.updateDonation(data.donationId, { items: updatedItems, status: updatedStatus });

      await this.createActivityLog({
        type: 'claim_created',
        actorId: data.volunteerId,
        actorName: volunteer.name,
        timestamp: new Date().toISOString(),
        details: {
          claimId: claim.id,
          itemType: data.itemType,
          quantity: data.quantity,
          donationId: data.donationId,
          shelterRequestId: data.shelterRequestId,
        },
        description: `${volunteer.name} claimed ${data.quantity} ${data.itemType} from ${donation.donorName} for ${shelterRequest.shelterName}`,
      });

      return { success: true, data: claim };
    } catch (error) {
      console.error('Error creating claim:', error);
      return { success: false, error: 'Failed to create claim' };
    }
  }

  async updateClaimStatus(id: string, newStatus: 'Picked up' | 'Delivered' | 'Cancelled'): Promise<ApiResponse<Claim>> {
    try {
      const claim = await this.getClaim(id);
      if (!claim) {
        return { success: false, error: 'Claim not found' };
      }

      const validation = validateClaimTransition(claim.status, newStatus);
      if (!validation.valid) {
        return { success: false, error: validation.error };
      }

      const now = new Date().toISOString();
      const updates: Partial<Claim> = { status: newStatus };

      if (newStatus === 'Picked up') {
        updates.pickedUpAt = now;
        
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
          details: { claimId: id, itemType: claim.itemType, quantity: claim.quantity },
          description: `${claim.volunteerName} confirmed pickup of ${claim.quantity} ${claim.itemType}`,
        });
      } else if (newStatus === 'Delivered') {
        updates.deliveredAt = now;
        
        const shelterRequest = await this.getShelterRequest(claim.shelterRequestId);
        if (shelterRequest) {
          const updatedItems = updateShelterRequestQuantitiesOnDelivery(shelterRequest, claim.itemType, claim.quantity);
          const updatedStatus = calculateShelterRequestStatus(updatedItems);
          await this.updateShelterRequest(claim.shelterRequestId, { items: updatedItems, status: updatedStatus });
        }

        await this.createActivityLog({
          type: 'delivery_completed',
          actorId: claim.volunteerId,
          actorName: claim.volunteerName,
          timestamp: now,
          details: { claimId: id, itemType: claim.itemType, quantity: claim.quantity },
          description: `${claim.volunteerName} delivered ${claim.quantity} ${claim.itemType} to ${claim.shelterName}`,
        });
      } else if (newStatus === 'Cancelled') {
        updates.cancelledAt = now;
        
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
          details: { claimId: id, itemType: claim.itemType, quantity: claim.quantity },
          description: `${claim.volunteerName} cancelled claim for ${claim.quantity} ${claim.itemType}`,
        });
      }

      const updatedClaim = { ...claim, ...updates };
      
      const command = new PutCommand({
        TableName: TABLES.CLAIMS,
        Item: updatedClaim,
      });

      await docClient.send(command);
      return { success: true, data: updatedClaim };
    } catch (error) {
      console.error('Error updating claim status:', error);
      return { success: false, error: 'Failed to update claim status' };
    }
  }

  // Activity Log
  async getActivityLog(limit: number = 50): Promise<ActivityLogEntry[]> {
    try {
      const command = new ScanCommand({
        TableName: TABLES.ACTIVITY,
        Limit: limit,
      });
      const response = await docClient.send(command);
      const items = (response.Items || []) as ActivityLogEntry[];
      return items.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    } catch (error) {
      console.error('Error fetching activity log:', error);
      return [];
    }
  }

  async createActivityLog(entry: Omit<ActivityLogEntry, 'id'>): Promise<void> {
    try {
      const logEntry: ActivityLogEntry = {
        id: `a${Date.now()}`,
        ...entry,
      };

      const command = new PutCommand({
        TableName: TABLES.ACTIVITY,
        Item: logEntry,
      });

      await docClient.send(command);
    } catch (error) {
      console.error('Error creating activity log:', error);
    }
  }

  // Volunteers (using in-memory for now, can be moved to DynamoDB)
  async getVolunteers(): Promise<Volunteer[]> {
    return sampleVolunteers;
  }

  async getVolunteer(id: string): Promise<Volunteer | null> {
    return sampleVolunteers.find(v => v.id === id) || null;
  }
}

export const awsDataService = new AwsDataService();
