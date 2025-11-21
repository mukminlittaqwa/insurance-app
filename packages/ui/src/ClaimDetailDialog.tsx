import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  CircularProgress,
  Box,
} from "@mui/material";
import { Send } from "@mui/icons-material";
import { ClaimTimeline } from "./ClaimTimeline";
import { ClaimActionButtons } from "./ClaimActionButtons";

interface ClaimDetail {
  id: string;
  policy_number: string;
  claim_amount: number;
  description: string;
  status: string;
  history: Array<{
    status: string;
    changed_at: string;
    notes?: string;
  }>;
}

interface ClaimDetailDialogProps {
  open: boolean;
  claim: ClaimDetail | null;
  loading: boolean;
  userRole: "user" | "verifier" | "approver";
  onClose: () => void;
  onVerify?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  isVerifying?: boolean;
  isApproving?: boolean;
  isRejecting?: boolean;
  onSubmitDraft?: () => void;
  isSubmitting?: boolean;
}

export function ClaimDetailDialog({
  open,
  claim,
  loading,
  userRole,
  onClose,
  onVerify,
  onApprove,
  onReject,
  isVerifying,
  isApproving,
  isRejecting,
  onSubmitDraft,
  isSubmitting,
}: ClaimDetailDialogProps) {
  if (!open || (!loading && !claim)) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <Box
        sx={{
          background: "linear-gradient(to right, #2563eb, #4f46e5)",
          color: "white",
          textAlign: "center",
          py: 5,
          borderRadius: "16px 16px 0 0",
        }}
      >
        <Typography variant="h4" fontWeight="800" letterSpacing="-0.5px">
          Detail Pengajuan Claim
        </Typography>
      </Box>

      <DialogContent sx={{ pt: 6, pb: 4 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" py={10}>
            <CircularProgress size={56} thickness={5} />
          </Box>
        ) : (
          <Box sx={{ spaceY: 10 }}>
            <Box
              sx={{
                backgroundColor: "#f9fafb",
                borderRadius: 3,
                p: 5,
                border: "1px solid #e5e7eb",
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: 6,
                  mb: 6,
                }}
              >
                <Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontWeight="600"
                    gutterBottom
                  >
                    Nomor Polis
                  </Typography>
                  <Typography variant="h6" fontWeight="bold" color="gray.900">
                    {claim!.policy_number}
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontWeight="600"
                    gutterBottom
                  >
                    Jumlah Klaim
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#059669">
                    Rp {claim!.claim_amount.toLocaleString("id-ID")}
                  </Typography>
                </Box>
              </Box>

              <Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  fontWeight="600"
                  gutterBottom
                >
                  Deskripsi Kejadian
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    p: 4,
                    backgroundColor: "white",
                    borderRadius: 2,
                    border: "1px solid #d1d5db",
                    minHeight: 80,
                  }}
                >
                  <Typography variant="body1" color="gray.800" lineHeight={1.7}>
                    {claim!.description}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box sx={{ mt: 8 }}>
              <Typography
                variant="h6"
                fontWeight="bold"
                textAlign="center"
                color="gray.800"
                mb={5}
              >
                Riwayat Status Claim
              </Typography>
              <ClaimTimeline history={claim!.history} />
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions
        sx={{
          px: 6,
          py: 4,
          backgroundColor: "#f9fafb",
          borderTop: "1px solid #e5e7eb",
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: 3,
        }}
      >
        <Button
          onClick={onClose}
          variant="outlined"
          size="large"
          sx={{ minWidth: 140 }}
        >
          Tutup
        </Button>

        <Box
          sx={{
            display: "flex",
            gap: 3,
            flexDirection: { xs: "column", sm: "row" },
            width: { xs: "100%", sm: "auto" },
          }}
        >
          {userRole === "user" && claim?.status === "draft" && (
            <Button
              variant="contained"
              size="large"
              startIcon={<Send />}
              onClick={onSubmitDraft}
              disabled={isSubmitting}
              sx={{
                background: "linear-gradient(to right, #059669, #14b8a6)",
                color: "white",
                fontWeight: "bold",
                px: 5,
                minWidth: 200,
                "&:hover": {
                  background: "linear-gradient(to right, #047857, #0d9488)",
                },
              }}
            >
              {isSubmitting ? "Mengirim..." : "Submit Claim"}
            </Button>
          )}

          {(userRole === "verifier" || userRole === "approver") && claim && (
            <ClaimActionButtons
              status={claim.status}
              userRole={userRole}
              isVerifying={isVerifying}
              isApproving={isApproving}
              isRejecting={isRejecting}
              onVerify={onVerify || (() => {})}
              onApprove={onApprove || (() => {})}
              onReject={onReject || (() => {})}
            />
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
}
