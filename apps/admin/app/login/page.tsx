"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { login } from "api/auth";
import {
  Button,
  TextField,
  Typography,
  Box,
  Card,
  Alert,
  CircularProgress,
} from "@mui/material";
import { Login as LoginIcon, Person, Lock } from "@mui/icons-material";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (res) => {
      const { token, user } = res.data.data;
      localStorage.setItem("auth_token", token);
      localStorage.setItem("user_data", JSON.stringify(user));

      if (user.role === "verifier" || user.role === "approver") {
        router.push("/");
      }
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || "Username atau password salah!");
    },
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

      <Card className="relative w-full max-w-md shadow-2xl rounded-3xl overflow-hidden">
        <div className="bg-linear-to-r from-blue-600 to-purple-700 p-10 text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-md">
            <LoginIcon className="text-white" sx={{ fontSize: 48 }} />
          </div>
          <Typography variant="h4" className="text-white font-bold">
            Portal admin Asuransi
          </Typography>
        </div>

        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const username = formData.get("username") as string;
            const password = formData.get("password") as string;
            setError("");
            mutation.mutate({ username, password });
          }}
          className="p-10 space-y-6 flex flex-col gap-5"
        >
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            fullWidth
            label="Username"
            name="username"
            required
            placeholder="member1"
            InputProps={{
              startAdornment: <Person className="text-gray-500 mr-3" />,
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "16px",
                bgcolor: "#f8fafc",
              },
            }}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            required
            placeholder="••••••••"
            InputProps={{
              startAdornment: <Lock className="text-gray-500 mr-3" />,
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "16px",
                bgcolor: "#f8fafc",
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            size="large"
            disabled={mutation.isPending}
            className="py-5 text-lg font-bold bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl"
          >
            {mutation.isPending ? <>Loading...</> : "Masuk"}
          </Button>

          <div className="text-center text-sm bg-gray-50 rounded-2xl p-4">
            <p className="font-bold">Test Account:</p>
            <p>
              <strong>User:</strong> verificator1 → password123
            </p>
            <p>
              <strong>User:</strong> approval1 → password123
            </p>
          </div>
        </Box>
      </Card>
    </div>
  );
}
