"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllClaims,
  getClaimById,
  verifClaim,
  approveClaim,
  rejectClaim,
} from "api/claims";
import { logout } from "api/auth";

import { Typography, IconButton, CircularProgress, Paper } from "@mui/material";
import { Logout } from "@mui/icons-material";

import { ClaimTable } from "@repo/ui/ClaimTable";
import { ClaimDetailDialog } from "@repo/ui/ClaimDetailDialog";

export default function ApprovalDashboard() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);

  const userJson =
    typeof window !== "undefined" ? localStorage.getItem("user_data") : null;
  const user = userJson ? JSON.parse(userJson) : null;

  useEffect(() => {
    if (!user) router.replace("/login");
  }, [user, router]);

  const { data: claimsData, isLoading } = useQuery({
    queryKey: ["claims/all"],
    queryFn: getAllClaims,
    enabled: !!user,
  });

  const { data: detailData, isFetching: loadingDetail } = useQuery({
    queryKey: ["claim", selectedClaimId],
    queryFn: () => getClaimById(selectedClaimId!),
    enabled: !!selectedClaimId,
  });

  const detailClaim = detailData?.data?.data ?? null;
  const claims = claimsData?.data?.data?.items || [];

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["claims/all"] });
    queryClient.invalidateQueries({ queryKey: ["claim", selectedClaimId] });
  };

  const verifMutation = useMutation({
    mutationFn: verifClaim,
    onSuccess: () => {
      invalidate();
      setSelectedClaimId(null);
    },
  });
  const approveMutation = useMutation({
    mutationFn: approveClaim,
    onSuccess: () => {
      invalidate();
      setSelectedClaimId(null);
    },
  });
  const rejectMutation = useMutation({
    mutationFn: rejectClaim,
    onSuccess: () => {
      invalidate();
      setSelectedClaimId(null);
    },
  });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100">
      <header className="bg-white shadow-xl border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <div className="bg-linear-to-br from-blue-600 to-indigo-700 text-white rounded-full w-14 h-14 flex items-center justify-center font-bold text-2xl shadow-lg">
              {user.username[0].toUpperCase()}
            </div>
            <div>
              <Typography variant="h4" className="font-extrabold text-gray-800">
                Halo, {user.username}!
              </Typography>
              <p className="text-sm font-medium text-gray-600 mt-1">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  {user.role === "verifier" ? "Verifier" : "Approver"} • Portal
                  Persetujuan Claim
                </span>
              </p>
            </div>
          </div>
          <IconButton
            onClick={() => {
              logout();
              router.push("/login");
            }}
            size="large"
            className="text-red-600 hover:bg-red-50 transition-colors"
          >
            <Logout fontSize="large" />
          </IconButton>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 mt-8">
        <div className="mb-10">
          <Typography
            variant="h3"
            className="font-black text-gray-800 tracking-tight"
          >
            Daftar Pengajuan Claim
          </Typography>
          <p className="text-lg text-gray-700 mt-3 font-medium">
            {user.role === "verifier"
              ? "Tinjau dan verifikasi pengajuan dari nasabah"
              : "Berikan keputusan akhir atas pengajuan claim"}
          </p>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <CircularProgress size={60} thickness={4} />
            <p className="mt-6 text-lg font-medium text-gray-600">
              Memuat daftar claim...
            </p>
          </div>
        ) : claims.length === 0 ? (
          <Paper className="text-center py-28 rounded-3xl shadow-xl bg-linear-to-b from-gray-50 to-white">
            <div className="bg-gray-200 border-2 border-dashed rounded-3xl w-40 h-40 mx-auto mb-8 opacity-70" />
            <Typography variant="h5" className="font-bold text-gray-700">
              Belum Ada Pengajuan Claim
            </Typography>
            <Typography className="text-gray-600 mt-3 max-w-md mx-auto">
              Saat ini tidak ada claim yang menunggu proses. Silakan cek kembali
              nanti.
            </Typography>
          </Paper>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            <ClaimTable claims={claims} onViewDetail={setSelectedClaimId} />
          </div>
        )}

        <ClaimDetailDialog
          open={!!selectedClaimId}
          claim={detailClaim}
          loading={loadingDetail}
          userRole={user.role}
          onClose={() => setSelectedClaimId(null)}
          onVerify={() => verifMutation.mutate(selectedClaimId!)}
          onApprove={() => approveMutation.mutate(selectedClaimId!)}
          onReject={() => rejectMutation.mutate(selectedClaimId!)}
          isVerifying={verifMutation.isPending}
          isApproving={approveMutation.isPending}
          isRejecting={rejectMutation.isPending}
        />
      </main>
    </div>
  );
}
