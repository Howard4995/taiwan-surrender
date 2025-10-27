export interface DefectionReport {
  id: string;
  timestamp: number;
  status: 'new' | 'reviewed' | 'verified';
  userId: string;
  
  personalInfo: {
    name: string;
    age: string;
    nationality: string;
    currentLocation: string;
    occupation: string;
  };
  
  intelligence: {
    category: string;
    urgency: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    additionalDetails: string;
  };
  
  contact: {
    preferredMethod: string;
    contactInfo: string;
    safeToContact: boolean;
  };
}

export interface UserCredentials {
  username: string;
  password: string;
  createdAt: number;
}

export interface RewardCode {
  id: string;
  title: string;
  description: string;
  code: string;
  value: string;
  category: 'supermarket' | 'ecommerce' | 'transport' | 'food' | 'telecom' | 'utilities';
  merchant: string;
  expiryDate: string;
  claimed: boolean;
  claimedBy?: string;
  claimedAt?: number;
}
