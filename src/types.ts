export type UserRole = 'user' | 'admin';

export interface UserProfile {
  uid: string;
  companyName: string;
  country: string;
  address: string;
  website?: string;
  representativeName: string;
  position: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  isFeatured: boolean;
}

export type LOIStatus = 
  | "En recherche fournisseur" 
  | "Offre envoyée" 
  | "En négociation" 
  | "Fournisseur identifié" 
  | "Transaction finalisée";

export interface AdminResponse {
  quantity: string;
  incoterm: string;
  location: string;
  price: string;
  delay: string;
  attachments?: string[];
  message: string;
}

export interface LOI {
  id: string;
  userId: string;
  product: string;
  quantity: string;
  budget: string;
  incoterm: string;
  port: string;
  deadline: string;
  specifications: string;
  status: LOIStatus;
  adminResponse?: AdminResponse;
  createdAt: any; // Firestore Timestamp
}

export interface ContactRequest {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  region: string;
  message: string;
  createdAt: any;
}
