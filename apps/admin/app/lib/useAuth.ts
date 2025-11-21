"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function useAuth(requiredRole?: "user" | "verifier" | "approver") {
  const router = useRouter();
  const userJson =
    typeof window !== "undefined" ? localStorage.getItem("user_data") : null;
  const user = userJson ? JSON.parse(userJson) : null;

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }

    if (requiredRole && user.role !== requiredRole) {
      router.replace("/login");
    }
  }, [user, router, requiredRole]);

  return { user };
}
