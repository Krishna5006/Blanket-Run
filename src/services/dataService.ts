// Abstract data service interface
// Implementations: mockDataService (demo), awsDataService (production)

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
} from '@/types';

export interface DataService {
  // Donations
  getDonations(): Promise<Donation[]>;
  getDonation(id: string): Promise<Donation | null>;
  createDonation(data: DonationFormData): Promise<ApiResponse<Donation>>;
  updateDonation(id: string, data: Partial<Donation>): Promise<ApiResponse<Donation>>;
  deleteDonation(id: string): Promise<ApiResponse<void>>;

  // Shelter Requests
  getShelterRequests(): Promise<ShelterRequest[]>;
  getShelterRequest(id: string): Promise<ShelterRequest | null>;
  createShelterRequest(data: ShelterRequestFormData): Promise<ApiResponse<ShelterRequest>>;
  updateShelterRequest(id: string, data: Partial<ShelterRequest>): Promise<ApiResponse<ShelterRequest>>;
  deleteShelterRequest(id: string): Promise<ApiResponse<void>>;

  // Claims
  getClaims(): Promise<Claim[]>;
  getClaim(id: string): Promise<Claim | null>;
  getClaimsByVolunteer(volunteerId: string): Promise<Claim[]>;
  createClaim(data: ClaimFormData): Promise<ApiResponse<Claim>>;
  updateClaimStatus(id: string, status: 'Picked up' | 'Delivered' | 'Cancelled'): Promise<ApiResponse<Claim>>;

  // Activity Log
  getActivityLog(limit?: number): Promise<ActivityLogEntry[]>;
  createActivityLog(entry: Omit<ActivityLogEntry, 'id'>): Promise<void>;

  // Volunteers
  getVolunteers(): Promise<Volunteer[]>;
  getVolunteer(id: string): Promise<Volunteer | null>;
}
