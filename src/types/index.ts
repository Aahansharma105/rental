export type UserRole = 'OWNER' | 'RENTER' | 'ADMIN';

export type PropertyType = 'Room' | 'Flat' | 'Apartment' | 'House' | 'PG' | 'Hostel' | 'Shop';

export type FurnishedStatus = 'Unfurnished' | 'Semi-Furnished' | 'Fully-Furnished';

export type SuitableFor = 'Student' | 'Family' | 'Bachelor' | 'Female' | 'Working Professional';

export type PropertyStatus = 'Available' | 'Rented';

export type VisitStatus = 'Pending' | 'Approved' | 'Rejected' | 'Completed';

export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled';

export type VerificationStatus = 'Not Submitted' | 'Pending' | 'Verified' | 'Rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  verificationStatus: VerificationStatus;
  avatar?: string;
  createdAt: string;
}

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  rentPrice: number;
  securityDeposit: number;
  location: string;
  fullAddress: string;
  googleMapUrl?: string;
  city: string;
  state: string;
  pincode: string;
  rooms: number;
  bathrooms: number;
  furnishedStatus: FurnishedStatus;
  parking: boolean;
  wifi: boolean;
  waterSupply: string;
  electricityBackup: boolean;
  suitableFor: SuitableFor[];
  description: string;
  images: string[];
  videoUrl?: string;
  status: PropertyStatus;
  verified: boolean;
  featured?: boolean;
  viewsCount: number;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  createdAt: string;
  rating?: number;
  reviewsCount?: number;
}

export interface VisitRequest {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  location: string;
  renterId: string;
  renterName: string;
  renterPhone: string;
  renterEmail: string;
  ownerId: string;
  visitDate: string;
  visitTime: string;
  status: VisitStatus;
  notes?: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  location: string;
  rentPrice: number;
  securityDeposit: number;
  renterId: string;
  renterName: string;
  renterPhone: string;
  renterEmail: string;
  ownerId: string;
  moveInDate: string;
  totalPaid: number;
  status: BookingStatus;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'VISIT' | 'BOOKING' | 'PROPERTY' | 'VERIFICATION' | 'SYSTEM';
  read: boolean;
  createdAt: string;
}

export interface VerificationRequest {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  aadhaarNo: string;
  panNo: string;
  documentUrl?: string;
  status: VerificationStatus;
  submittedAt: string;
}

export interface Review {
  id: string;
  propertyId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}
