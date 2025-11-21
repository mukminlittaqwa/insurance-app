import { Box, Button } from "@mui/material";
import { CheckCircle, ThumbUp, ThumbDown } from "@mui/icons-material";

interface ClaimActionButtonsProps {
  status: string;
  userRole: string;
  isVerifying?: boolean;
  isApproving?: boolean;
  isRejecting?: boolean;
  onVerify: () => void;
  onApprove: () => void;
  onReject: () => void;
}

export function ClaimActionButtons({
  status,
  userRole,
  isVerifying,
  isApproving,
  isRejecting,
  onVerify,
  onApprove,
  onReject,
}: ClaimActionButtonsProps) {
  const isVerifier = userRole === "verifier";
  const isApprover = userRole === "approver";

  if (!isVerifier && !isApprover) return null;

  return (
    <Box className="flex gap-3 flex-wrap">
      {isVerifier && status === "submitted" && (
        <Button
          variant="contained"
          startIcon={<CheckCircle />}
          onClick={onVerify}
          disabled={isVerifying}
          className="bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          {isVerifying ? "Memproses..." : "Tandai Sudah Ditinjau"}
        </Button>
      )}

      {isApprover && status === "reviewed" && (
        <div className="flex flex-row gap-2">
          <Button
            variant="contained"
            color="success"
            startIcon={<ThumbUp />}
            onClick={onApprove}
            disabled={isApproving || isRejecting}
          >
            {isApproving ? "Memproses..." : "Setujui"}
          </Button>
          <Button
            variant="contained"
            color="error"
            startIcon={<ThumbDown />}
            onClick={onReject}
            disabled={isApproving || isRejecting}
          >
            {isRejecting ? "Memproses..." : "Tolak"}
          </Button>
        </div>
      )}
    </Box>
  );
}
