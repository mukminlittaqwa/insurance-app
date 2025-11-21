export type Role = "USER" | "VERIFIER" | "APPROVER";

export type ClaimStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "REVIEWED"
  | "APPROVED"
  | "REJECTED";

export interface Claim {
  id: string;
  userId: string;
  title: string;
  description: string;
  amount: number;
  status: ClaimStatus;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}
