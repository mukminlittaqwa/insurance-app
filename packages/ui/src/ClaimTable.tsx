import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
} from "@mui/material";
import { Visibility } from "@mui/icons-material";
import { ClaimStatusBadge } from "./ClaimStatusBadge";

interface Claim {
  id: string;
  policy_number: string;
  claim_amount: number;
  description: string;
  status: string;
  created_at: string;
}

interface ClaimTableProps {
  claims: Claim[];
  onViewDetail: (id: string) => void;
}

export function ClaimTable({ claims, onViewDetail }: ClaimTableProps) {
  return (
    <Paper elevation={6} className="rounded-2xl overflow-hidden">
      <Table>
        <TableHead>
          <TableRow className="bg-gradient-to-r from-blue-600 to-indigo-600">
            <TableCell className="text-white font-bold">Nomor Polis</TableCell>
            <TableCell className="text-white font-bold">Jumlah</TableCell>
            <TableCell className="text-white font-bold">Deskripsi</TableCell>
            <TableCell className="text-white font-bold">Status</TableCell>
            <TableCell className="text-white font-bold">Tanggal</TableCell>
            <TableCell className="text-white font-bold text-center">
              Aksi
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {claims.map((claim) => (
            <TableRow
              key={claim.id}
              className="hover:bg-gray-50 transition-colors"
            >
              <TableCell className="font-medium">
                {claim.policy_number}
              </TableCell>
              <TableCell className="font-semibold text-blue-700">
                Rp {claim.claim_amount.toLocaleString("id-ID")}
              </TableCell>
              <TableCell className="max-w-xs truncate">
                {claim.description}
              </TableCell>
              <TableCell>
                <ClaimStatusBadge status={claim.status as any} />
              </TableCell>
              <TableCell>
                {new Date(claim.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </TableCell>
              <TableCell className="text-center">
                <Tooltip title="Lihat Detail">
                  <IconButton
                    size="small"
                    color="primary"
                    onClick={() => onViewDetail(claim.id)}
                  >
                    <Visibility />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
