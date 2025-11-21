"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getMyClaims,
  createClaim,
  getClaimById,
  submitClaim,
} from "api/claims";
import { logout } from "api/auth";

import {
  Typography,
  IconButton,
  CircularProgress,
  Paper,
  Button,
} from "@mui/material";
import { Add, Logout } from "@mui/icons-material";

import { ClaimTable } from "@repo/ui/ClaimTable";
import { ClaimDetailDialog } from "@repo/ui/ClaimDetailDialog";
import { ClaimCreateDialog } from "@repo/ui/ClaimCreateDialog";

export default function UserDashboard() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);
  const [openCreate, setOpenCreate] = useState(false);

  const userJson =
    typeof window !== "undefined" ? localStorage.getItem("user_data") : null;
  const user = userJson ? JSON.parse(userJson) : null;

  useEffect(() => {
    if (!user) router.replace("/login");
  }, [user, router]);

  const { data: claimsData, isLoading } = useQuery({
    queryKey: ["claims/my"],
    queryFn: getMyClaims,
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
    queryClient.invalidateQueries({ queryKey: ["claims/my"] });
    queryClient.invalidateQueries({ queryKey: ["claim", selectedClaimId] });
  };

  const createMutation = useMutation({
    mutationFn: createClaim,
    onSuccess: () => {
      invalidate();
      setOpenCreate(false);
    },
  });

  const submitMutation = useMutation({
    mutationFn: submitClaim,
    onSuccess: () => {
      invalidate();
      setSelectedClaimId(null);
    },
  });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-100">
      <header className="bg-white shadow-2xl border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <div className="bg-linear-to-br from-emerald-500 to-teal-600 text-white rounded-full w-14 h-14 flex items-center justify-center font-bold text-2xl shadow-xl">
              {user.username[0].toUpperCase()}
            </div>
            <div>
              <Typography variant="h4" className="font-extrabold text-gray-800">
                Selamat Datang, {user.username}!
              </Typography>
              <p className="text-sm font-medium text-gray-600 mt-1 flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                Nasabah • Portal Pengajuan Claim Asuransi
              </p>
            </div>
          </div>
          <IconButton
            onClick={() => {
              logout();
              router.push("/login");
            }}
            size="large"
            className="text-red-600 hover:bg-red-50 transition-all"
          >
            <Logout fontSize="large" />
          </IconButton>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 mt-8">
        <div className="mb-10 text-center md:text-left">
          <Typography
            variant="h3"
            className="font-black text-gray-800 tracking-tight"
          >
            Pengajuan Claim Asuransi Anda
          </Typography>
          <p className="text-lg text-gray-700 mt-4 font-medium max-w-3xl">
            Ajukan dan pantau status claim kesehatan, kendaraan, atau properti
            Anda dengan mudah dan cepat.
          </p>
        </div>

        <div className="flex justify-center md:justify-end mb-8">
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={() => setOpenCreate(true)}
            className="bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-all"
          >
            Ajukan Claim Baru
          </Button>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <CircularProgress size={70} thickness={5} />
            <p className="mt-8 text-xl font-medium text-gray-600">
              Memuat pengajuan Anda...
            </p>
          </div>
        ) : claims.length === 0 ? (
          <Paper className="text-center py-32 rounded-3xl shadow-2xl bg-linear-to-b from-gray-50 to-white border border-gray-200">
            <div className="bg-gray-200 border-2 border-dashed rounded-3xl w-48 h-48 mx-auto mb-10 opacity-60" />
            <Typography variant="h4" className="font-bold text-gray-800">
              Belum Ada Pengajuan Claim
            </Typography>
            <Typography className="text-gray-600 mt-4 text-lg max-w-lg mx-auto">
              Anda belum pernah mengajukan claim. Klik tombol{" "}
              <strong>"Ajukan Claim Baru"</strong> untuk memulai.
            </Typography>
          </Paper>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            <ClaimTable claims={claims} onViewDetail={setSelectedClaimId} />
          </div>
        )}

        <ClaimCreateDialog
          open={openCreate}
          onClose={() => setOpenCreate(false)}
          onSubmit={(data) => createMutation.mutate(data)}
          isPending={createMutation.isPending}
        />

        <ClaimDetailDialog
          open={!!selectedClaimId}
          claim={detailClaim}
          loading={loadingDetail}
          userRole="user"
          onClose={() => setSelectedClaimId(null)}
          onSubmitDraft={() =>
            detailClaim?.status === "draft" &&
            submitMutation.mutate(selectedClaimId!)
          }
          isSubmitting={submitMutation.isPending}
        />
      </main>
    </div>
  );
}
