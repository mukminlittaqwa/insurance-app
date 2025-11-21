import type { Claim, User, ClaimStatus } from "@/app/types";

const CLAIMS_KEY = "insurance_claims_v2";
const USER_KEY = "insurance_user_v2";

export const storage = {
  getUser(): User | null {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  setUser(user: User | null) {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  },

  getClaims(): Claim[] {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(CLAIMS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveClaims(claims: Claim[]) {
    localStorage.setItem(CLAIMS_KEY, JSON.stringify(claims));
  },

  createClaim(claim: Omit<Claim, "id" | "createdAt" | "updatedAt">) {
    const claims = this.getClaims();
    const newClaim: Claim = {
      ...claim,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    claims.push(newClaim);
    this.saveClaims(claims);
    return newClaim;
  },

  updateClaimStatus(id: string, status: ClaimStatus) {
    const claims = this.getClaims();
    const idx = claims.findIndex((c) => c.id === id);
    if (idx !== -1) {
      claims[idx].status = status;
      claims[idx].updatedAt = new Date().toISOString();
      this.saveClaims(claims);
    }
  },
};
