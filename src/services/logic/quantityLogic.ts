// Quantity tracking and validation logic

import type { Donation, ShelterRequest, ItemType, ItemQuantity, ShelterRequestItem } from '@/types';

export function calculateDonationStatus(items: ItemQuantity[]): 'Available' | 'Partially claimed' | 'Fully claimed' {
  const totalAvailable = items.reduce((sum, item) => sum + item.available, 0);
  const totalClaimed = items.reduce((sum, item) => sum + item.claimed + item.pickedUp, 0);

  if (totalClaimed === 0) {
    return 'Available';
  } else if (totalAvailable > 0) {
    return 'Partially claimed';
  } else {
    return 'Fully claimed';
  }
}

export function calculateShelterRequestStatus(items: ShelterRequestItem[]): 'Open' | 'Partially fulfilled' | 'Fulfilled' {
  const totalRemaining = items.reduce((sum, item) => sum + item.remaining, 0);
  const totalDelivered = items.reduce((sum, item) => sum + item.delivered, 0);

  if (totalDelivered === 0) {
    return 'Open';
  } else if (totalRemaining > 0) {
    return 'Partially fulfilled';
  } else {
    return 'Fulfilled';
  }
}

export function getAvailableQuantity(donation: Donation, itemType: ItemType): number {
  const item = donation.items.find(i => i.type === itemType);
  return item?.available || 0;
}

export function getRemainingQuantity(shelterRequest: ShelterRequest, itemType: ItemType): number {
  const item = shelterRequest.items.find(i => i.type === itemType);
  return item?.remaining || 0;
}

export function validateClaimQuantity(
  donation: Donation,
  itemType: ItemType,
  quantity: number
): { valid: boolean; error?: string } {
  const available = getAvailableQuantity(donation, itemType);
  
  if (quantity <= 0) {
    return { valid: false, error: 'Quantity must be greater than 0' };
  }
  
  if (quantity > available) {
    return { valid: false, error: `Only ${available} ${itemType} available` };
  }
  
  return { valid: true };
}

export function updateDonationQuantitiesOnClaim(
  donation: Donation,
  itemType: ItemType,
  quantity: number
): ItemQuantity[] {
  return donation.items.map(item => {
    if (item.type === itemType) {
      return {
        ...item,
        available: item.available - quantity,
        claimed: item.claimed + quantity,
      };
    }
    return item;
  });
}

export function updateDonationQuantitiesOnPickup(
  donation: Donation,
  itemType: ItemType,
  quantity: number
): ItemQuantity[] {
  return donation.items.map(item => {
    if (item.type === itemType) {
      return {
        ...item,
        claimed: item.claimed - quantity,
        pickedUp: item.pickedUp + quantity,
      };
    }
    return item;
  });
}

export function updateDonationQuantitiesOnCancel(
  donation: Donation,
  itemType: ItemType,
  quantity: number
): ItemQuantity[] {
  return donation.items.map(item => {
    if (item.type === itemType) {
      return {
        ...item,
        available: item.available + quantity,
        claimed: item.claimed - quantity,
      };
    }
    return item;
  });
}

export function updateShelterRequestQuantitiesOnDelivery(
  shelterRequest: ShelterRequest,
  itemType: ItemType,
  quantity: number
): ShelterRequestItem[] {
  return shelterRequest.items.map(item => {
    if (item.type === itemType) {
      return {
        ...item,
        delivered: item.delivered + quantity,
        remaining: Math.max(0, item.remaining - quantity),
      };
    }
    return item;
  });
}
