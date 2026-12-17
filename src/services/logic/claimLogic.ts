// Claim validation and state transition logic

import type { Claim, ClaimStatus, Donation } from '@/types';

export function validateClaimTransition(
  currentStatus: ClaimStatus,
  newStatus: ClaimStatus
): { valid: boolean; error?: string } {
  const transitions: Record<ClaimStatus, ClaimStatus[]> = {
    'Claimed': ['Picked up', 'Cancelled'],
    'Picked up': ['Delivered'],
    'Delivered': [],
    'Cancelled': [],
  };

  const allowedTransitions = transitions[currentStatus];
  
  if (!allowedTransitions.includes(newStatus)) {
    return {
      valid: false,
      error: `Cannot transition from ${currentStatus} to ${newStatus}`,
    };
  }

  return { valid: true };
}

export function canCancelClaim(claim: Claim): boolean {
  return claim.status === 'Claimed';
}

export function canConfirmPickup(claim: Claim): boolean {
  return claim.status === 'Claimed';
}

export function canMarkDelivered(claim: Claim): boolean {
  return claim.status === 'Picked up';
}

export function canDeleteDonation(donation: Donation, claims: Claim[]): boolean {
  // Cannot delete if there are active claims
  const activeClaims = claims.filter(
    claim => 
      claim.donationId === donation.id && 
      (claim.status === 'Claimed' || claim.status === 'Picked up')
  );
  
  return activeClaims.length === 0;
}

export function validateDonationDeletion(
  donation: Donation,
  claims: Claim[]
): { valid: boolean; error?: string } {
  if (!canDeleteDonation(donation, claims)) {
    return {
      valid: false,
      error: 'Cannot delete donation with active claims. Cancel or complete claims first.',
    };
  }
  
  return { valid: true };
}

export function getClaimsByDonation(claims: Claim[], donationId: string): Claim[] {
  return claims.filter(claim => claim.donationId === donationId);
}

export function getActiveClaimsByDonation(claims: Claim[], donationId: string): Claim[] {
  return claims.filter(
    claim => 
      claim.donationId === donationId && 
      (claim.status === 'Claimed' || claim.status === 'Picked up')
  );
}

export function getClaimDisplayStatus(claim: Claim): {
  label: string;
  color: string;
  icon: string;
} {
  const statusMap: Record<ClaimStatus, { label: string; color: string; icon: string }> = {
    'Claimed': {
      label: 'Claimed',
      color: 'text-warning bg-warning/10 border-warning',
      icon: '📋',
    },
    'Picked up': {
      label: 'Picked Up',
      color: 'text-accent bg-accent/10 border-accent',
      icon: '📦',
    },
    'Delivered': {
      label: 'Delivered',
      color: 'text-success bg-success/10 border-success',
      icon: '✅',
    },
    'Cancelled': {
      label: 'Cancelled',
      color: 'text-gray-500 bg-gray-100 border-gray-300',
      icon: '❌',
    },
  };

  return statusMap[claim.status];
}
