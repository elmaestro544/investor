export type UserRole = 'investor' | 'startup' | 'admin' | null;

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  avatarUrl?: string;
  verified: boolean;
}

export interface Startup {
  id: string;
  name: string;
  industry: string;
  fundingGoal: number;
  description: string;
  pitchDeckUrl?: string;
  logoUrl?: string;
  status: 'fundraising' | 'closed' | 'negotiating' | 'under_review';
  ownerId: string;
}

export interface Investor {
  id: string;
  name: string;
  firmName: string;
  ticketSize: string;
  interests: string[];
  ownerId: string;
}

export interface Deal {
  id: string;
  startupId: string;
  investorId: string;
  amount: number;
  equity: number;
  status: 'proposal' | 'due_diligence' | 'contract' | 'signed' | 'rejected';
  lastUpdated: string;
}

export interface AuditLog {
  id: string;
  action: string;
  adminId: string;
  targetId: string;
  timestamp: string;
  details: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum SecurityLevel {
  HIGH = 'High - Encryption Enabled',
  MEDIUM = 'Medium - Standard TLS',
  LOW = 'Low - Public Access'
}