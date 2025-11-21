import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from "@mui/lab";
import { Paper, Typography } from "@mui/material";
import {
  AccessTime,
  HowToReg,
  CheckCircle,
  ThumbUp,
  ThumbDown,
} from "@mui/icons-material";

interface HistoryItem {
  status: string;
  changed_at: string;
  notes?: string;
}

interface ClaimTimelineProps {
  history: HistoryItem[];
}

export function ClaimTimeline({ history }: ClaimTimelineProps) {
  const getDotColor = (
    status: string
  ): "grey" | "primary" | "info" | "success" | "error" => {
    switch (status) {
      case "draft":
      case "submitted":
        return "grey";
      case "reviewed":
        return "info";
      case "approved":
        return "success";
      case "rejected":
        return "error";
      default:
        return "grey";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "draft":
        return <AccessTime fontSize="small" />;
      case "submitted":
        return <HowToReg fontSize="small" />;
      case "reviewed":
        return <CheckCircle fontSize="small" />;
      case "approved":
        return <ThumbUp fontSize="small" />;
      case "rejected":
        return <ThumbDown fontSize="small" />;
      default:
        return <AccessTime fontSize="small" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "draft":
        return "Dibuat (Draft)";
      case "submitted":
        return "Diajukan";
      case "reviewed":
        return "Telah Selesai Direview";
      case "approved":
        return "Disetujui";
      case "rejected":
        return "Ditolak";
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <Timeline>
      {history.map((h, i) => (
        <TimelineItem key={i}>
          <TimelineOppositeContent color="text.secondary" className="text-sm">
            {new Date(h.changed_at).toLocaleString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </TimelineOppositeContent>

          <TimelineSeparator>
            <TimelineDot
              color={getDotColor(h.status)}
              variant={h.status === "draft" ? "outlined" : "filled"}
              sx={{
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {getStatusIcon(h.status)}
            </TimelineDot>
            {i < history.length - 1 && <TimelineConnector />}
          </TimelineSeparator>

          <TimelineContent>
            <Paper elevation={3} className="p-4 rounded-xl">
              <Typography className="font-semibold text-gray-800">
                {getStatusLabel(h.status)}
              </Typography>
              {h.notes && (
                <Typography className="text-sm text-gray-600 mt-2 italic">
                  "{h.notes}"
                </Typography>
              )}
            </Paper>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
