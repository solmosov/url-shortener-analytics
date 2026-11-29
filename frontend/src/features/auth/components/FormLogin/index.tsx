import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Alert, Box, Button, CircularProgress, Link, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";

type ApiResponse = {
  token?: string;
  accessToken?: string;
  message?: string;
};

const apiBaseUrl = import.meta.env.VITE_API_URL ?? "";

export default function FormLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const loginMutation = useMutation({
    mutationFn: async (credentials: { username: string; password: string }) => {
      const response = await fetch(`${apiBaseUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = (await response.json().catch(() => ({}))) as ApiResponse;
      if (!response.ok) {
        throw new Error(data.message || "Unable to sign in. Check your details and try again.");
      }
      return data;
    },
    onSuccess: (data) => {
      login(data.token ?? data.accessToken);
      navigate("/", { replace: true });
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    loginMutation.mutate({ username, password });
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2.5}>
        <Box>
          <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
            Welcome back
          </Typography>
          <Typography color="text.secondary">Sign in to your account to continue.</Typography>
        </Box>
        {loginMutation.error && (
          <Alert severity="error">
            {loginMutation.error instanceof Error
              ? loginMutation.error.message
              : "Something went wrong. Please try again."}
          </Alert>
        )}
        <TextField
          label="Username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
          fullWidth
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" size="large" disabled={loginMutation.isPending} fullWidth>
          {loginMutation.isPending ? <CircularProgress size={24} color="inherit" /> : "Sign in"}
        </Button>
        <Typography color="text.secondary" sx={{ textAlign: "center" }}>
          Don&apos;t have an account? <Link component={RouterLink} to="/auth/register">Create one</Link>
        </Typography>
      </Stack>
    </Box>
  );
}
