import api from ".";

export interface Claim {
  id: string;
  user_id: string;
  policy_number: string;
  claim_amount: number;
  description: string;
  documents: string[];
  status: "draft" | "submitted" | "reviewed" | "approved" | "rejected";
  created_at: string;
  updated_at: string;
  history: Array<{
    status: string;
    changed_by: string;
    changed_at: string;
  }>;
}

export interface CreateClaimPayload {
  policy_number: string;
  claim_amount: number;
  description: string;
  documents?: string[];
}

export const getMyClaims = () =>
  api.get<{ success: true; data: { items: Claim[] } }>("/claims");

export const createClaim = (data: CreateClaimPayload) =>
  api.post<{ success: true; data: Claim }>("/claims", {
    ...data,
    documents: data.documents || [
      "https://example.com/document-placeholder.jpg",
    ],
  });

export const getClaimById = (id: string) =>
  api.get<{ success: true; data: Claim }>(`/claims/${id}`);

export const submitClaim = (id: string) => api.patch(`/claims/${id}/submit`);

export const getAllClaims = () =>
  api.get<{ success: true; data: { items: Claim[] } }>("/claims/all");

export const verifClaim = (id: string) => api.patch(`/claims/${id}/review`);

export const approveClaim = (id: string) => api.patch(`/claims/${id}/approve`);
export const rejectClaim = (id: string) => api.patch(`/claims/${id}/reject`);
