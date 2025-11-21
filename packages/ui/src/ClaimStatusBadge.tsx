import { Chip } from "@mui/material";
import {
  AccessTime,
  HowToReg,
  CheckCircle,
  ThumbUp,
  ThumbDown,
} from "@mui/icons-material";

type Status = "draft" | "submitted" | "reviewed" | "approved" | "rejected";

interface ClaimStatusBadgeProps {
  status: Status | string;
}

const statusConfig: Record<
  Status,
  {
    label: string;
    color: "default" | "primary" | "info" | "success" | "error";
    icon: React.ReactNode;
  }
> = {
  draft: {
    label: "Draft",
    color: "default",
    icon: <AccessTime className="w-4 h-4" />,
  },
  submitted: {
    label: "Diajukan",
    color: "primary",
    icon: <HowToReg className="w-4 h-4" />,
  },
  reviewed: {
    label: "Ditinjau",
    color: "info",
    icon: <CheckCircle className="w-4 h-4" />,
  },
  approved: {
    label: "Disetujui",
    color: "success",
    icon: <ThumbUp className="w-4 h-4" />,
  },
  rejected: {
    label: "Ditolak",
    color: "error",
    icon: <ThumbDown className="w-4 h-4" />,
  },
};

export function ClaimStatusBadge({ status }: ClaimStatusBadgeProps) {
  const config = statusConfig[status as Status] || {
    label: status,
    color: "default" as const,
    icon: null,
  };

  return (
    <Chip
      label={config.label}
      color={config.color}
      size="small"
      // icon={config.icon}
      className="font-medium"
    />
  );
}
