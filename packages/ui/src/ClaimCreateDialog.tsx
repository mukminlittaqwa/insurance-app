import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  policy_number: z.string().min(5, "Nomor polis minimal 5 karakter"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  claim_amount: z.coerce.number().min(100000, "Minimal Rp 100.000"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  isPending: boolean;
}

export function ClaimCreateDialog({
  open,
  onClose,
  onSubmit,
  isPending,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema) as any,
  });

  const submit = (data: FormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-black p-10 text-center">
        <Typography
          variant="h4"
          className="font-extrabold tracking-tight text-black drop-shadow-lg"
        >
          Ajukan Claim Baru
        </Typography>
        <Typography
          variant="body1"
          className="mt-3 text-white/90 font-medium drop-shadow"
        >
          Isi data dengan lengkap untuk mempercepat proses pengajuan Anda
        </Typography>
      </div>

      <form onSubmit={handleSubmit(submit)}>
        <DialogContent className="pt-8 pb-4 px-8">
          <div className="space-y-7 flex flex-col gap-2">
            <TextField
              label="Nomor Polis"
              placeholder="Contoh: POL123456789"
              fullWidth
              {...register("policy_number")}
              error={!!errors.policy_number}
              helperText={errors.policy_number?.message}
              InputProps={{
                className: "text-lg",
              }}
            />

            <TextField
              label="Deskripsi Kejadian"
              placeholder="Jelaskan secara detail apa yang terjadi..."
              multiline
              rows={6}
              fullWidth
              {...register("description")}
              error={!!errors.description}
              helperText={errors.description?.message || "Minimal 10 karakter"}
            />

            <TextField
              label="Jumlah Klaim"
              type="number"
              fullWidth
              InputProps={{
                startAdornment: (
                  <span className="text-gray-600 font-medium mr-3">Rp</span>
                ),
              }}
              placeholder="5000000"
              {...register("claim_amount")}
              error={!!errors.claim_amount}
              helperText={errors.claim_amount?.message || "Minimal Rp 100.000"}
            />
          </div>
        </DialogContent>

        <DialogActions className="px-8 pb-8 pt-4 bg-gray-50 rounded-b-2xl">
          <div className="w-full flex flex-col sm:flex-row gap-4 justify-end">
            <Button
              onClick={onClose}
              size="large"
              variant="outlined"
              className="min-w-32"
            >
              Batal
            </Button>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isPending}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold px-10 shadow-lg min-w-48"
            >
              {isPending ? "Sedang Mengirim..." : "Ajukan Claim Sekarang"}
            </Button>
          </div>
        </DialogActions>
      </form>
    </Dialog>
  );
}
