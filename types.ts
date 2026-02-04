export enum AccessLevel {
  BASIC = 'BASIC',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
  INSTRUCTOR = 'INSTRUCTOR'
}

export enum BadgeCategory {
  SAFETY = 'SAFETY',
  TECHNICAL = 'TECHNICAL',
  ENVIRONMENTAL = 'ENVIRONMENTAL',
  COMMUNITY = 'COMMUNITY'
}

export enum BadgeStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  EXPIRED = 'EXPIRED',
  DENIED = 'DENIED'
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  category: BadgeCategory;
  level: AccessLevel;
  imageUrl: string;
  issuingAuthority?: string;
}

export interface UserBadge {
  badgeId: string;
  status: BadgeStatus;
  earnedDate?: string;
  evidenceUrl?: string;
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  badges: UserBadge[]; // Changed from string[] to UserBadge objects
  memberSince: string;
  role: string;
}

export interface GearItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  size?: string;
  description: string;
  imageUrl: string;
  requiredBadgeId?: string; // If null, open to all
  dailyRate: number;
  inStock: number;
}

export interface Trip {
  id: string;
  title: string;
  date: string;
  location: string;
  difficulty: string;
  requiredBadgeId?: string;
  instructor: string;
  price: number;
  spots: number;
  imageUrl: string;
}

export interface LeaderNode {
  name: string;
  role: string;
  description: string;
  children?: LeaderNode[];
}