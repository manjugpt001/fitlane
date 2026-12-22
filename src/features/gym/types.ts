export type PlanDuration = "Monthly" | "Quarterly" | "Half-yearly" | "Yearly";
export type LeadStatus = "New" | "Contacted" | "Trial" | "Slipping";

export interface Lead {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  source: string;
  createdAt: string;
  status: LeadStatus;
}

export interface Member {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  photoName: string;
  idProofName: string;
  plan: PlanDuration;
  paid: boolean;
  joinedAt: string;
  status: "Active" | "Paused";
}

export interface Plan {
  duration: PlanDuration;
  price: string;
  description: string;
  highlighted?: boolean;
}
