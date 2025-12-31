export type UserRole = 'GUEST' | 'DONOR' | 'RECEIVER' | 'ADMIN';
export type VerificationStatus = 'UNVERIFIED' | 'PENDING' | 'VERIFIED' | 'REJECTED';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  verificationStatus: VerificationStatus;
  organization?: string;
  phone?: string;
  email?: string;
  address?: string;
  // Extra Info
  licenseNumber?: string; // FSSAI or NGO Reg
  capacity?: string; // For Receiver (People served)
  dailySurplus?: string; // For Donor (Avg meals)
}

export interface FoodSafetyData {
  cookedTime: string; // ISO string
  temperature: number;
  storageMethod: 'REFRIGERATED' | 'HOT_BOX' | 'ROOM_TEMP';
  allergens: string[];
  packaging: string;
  pickupWindow: string;
}

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  foodType: string;
  quantity: string; // e.g. "5kg" or "20 meals"
  address?: string; // Added for search functionality
  safetyData: FoodSafetyData;
  imageUrl?: string;
  status: 'AVAILABLE' | 'MATCHED' | 'COMPLETED' | 'EXPIRED';
  receiverId?: string;
  createdAt: string;
  location: { lat: number; lng: number };
}

export interface HandoverLog {
  id: string;
  donationId: string;
  receiverId: string;
  timestamp: string;
  condition: 'HOT' | 'COLD' | 'ACCEPTABLE' | 'NOT_ACCEPTABLE';
  otpUsed: string;
  proofImageUrl?: string;
}