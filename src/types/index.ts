// Core data types for Blanket Run

export type ItemType = 'jackets' | 'blankets' | 'sweaters' | 'gloves' | 'scarves' | 'hats' | 'socks';

export interface ItemQuantity {
  type: ItemType;
  total: number;
  available: number;
  claimed: number;
  pickedUp: number;
}

export type DonationStatus = 'Available' | 'Partially claimed' | 'Fully claimed';

export interface Donation {
  id: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  pickupAddress: string;
  pickupArea: string;
  items: ItemQuantity[];
  notes?: string;
  status: DonationStatus;
  createdAt: string;
  updatedAt: string;
  // Future: lat/lng for maps
  latitude?: number;
  longitude?: number;
}

export interface ShelterRequestItem {
  type: ItemType;
  requested: number;
  delivered: number;
  remaining: number;
}

export type ShelterRequestStatus = 'Open' | 'Partially fulfilled' | 'Fulfilled';

export interface ShelterRequest {
  id: string;
  shelterName: string;
  shelterEmail: string;
  shelterPhone: string;
  deliveryAddress: string;
  deliveryArea: string;
  items: ShelterRequestItem[];
  notes?: string;
  status: ShelterRequestStatus;
  createdAt: string;
  updatedAt: string;
  // Future: lat/lng for maps
  latitude?: number;
  longitude?: number;
}

export type ClaimStatus = 'Claimed' | 'Picked up' | 'Delivered' | 'Cancelled';

export interface Claim {
  id: string;
  donationId: string;
  shelterRequestId: string;
  volunteerId: string;
  volunteerName: string;
  itemType: ItemType;
  quantity: number;
  status: ClaimStatus;
  
  // Denormalized for display
  donorName: string;
  donorPhone: string;
  donorEmail: string;
  pickupAddress: string;
  pickupArea: string;
  
  shelterName: string;
  shelterPhone: string;
  shelterEmail: string;
  deliveryAddress: string;
  deliveryArea: string;
  
  claimedAt: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  cancelledAt?: string;
  
  // Future: route optimization
  estimatedDistance?: number;
  estimatedDuration?: number;
}

export type ActivityType = 
  | 'donation_created'
  | 'donation_updated'
  | 'donation_deleted'
  | 'shelter_request_created'
  | 'shelter_request_updated'
  | 'shelter_request_deleted'
  | 'claim_created'
  | 'claim_cancelled'
  | 'pickup_confirmed'
  | 'delivery_completed';

export interface ActivityLogEntry {
  id: string;
  type: ActivityType;
  actorId: string;
  actorName: string;
  timestamp: string;
  details: {
    donationId?: string;
    shelterRequestId?: string;
    claimId?: string;
    itemType?: ItemType;
    quantity?: number;
    [key: string]: string | number | undefined;
  };
  description: string;
}

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
}

// Form types
export interface DonationFormData {
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  pickupAddress: string;
  pickupArea: string;
  items: { type: ItemType; quantity: number }[];
  notes?: string;
}

export interface ShelterRequestFormData {
  shelterName: string;
  shelterEmail: string;
  shelterPhone: string;
  deliveryAddress: string;
  deliveryArea: string;
  items: { type: ItemType; quantity: number }[];
  notes?: string;
}

export interface ClaimFormData {
  donationId: string;
  itemType: ItemType;
  quantity: number;
  shelterRequestId: string;
  volunteerId: string;
  volunteerName?: string; // Optional - will use authenticated user's name
}

// Validation results
export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

// API responses
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
