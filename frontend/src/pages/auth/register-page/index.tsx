import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Alert, Box, Button, CircularProgress, Container, Link, Paper, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";

type ApiResponse = {
  token_type: string;
  access_token: string;
  message?: string;
};

const apiBaseUrl = import.meta.env.VITE_API_URL ?? "";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMismatch, setPasswordMismatch] = useState(false);
  const [success, setSuccess] = useState("");
  const registerMutation = useMutation({
    mutationFn: async (details: { full_name: string; username: string; password: string }) => {
      const response = await fetch(`${apiBaseUrl}/api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(details),
      });

      const data = (await response.json().catch(() => ({}))) as ApiResponse;
      if (!response.ok) {
        throw new Error(data.message || "Unable to create your account. Please try again.");
      }
      return data;
    },
    onSuccess: () => {
      setSuccess(`Account created. You can now sign in as ${username}.`);
      window.setTimeout(() => navigate("/auth", { replace: true }), 1200);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    registerMutation.reset();
    setSuccess("");
    setPasswordMismatch(password !== confirmPassword);

    if (password !== confirmPassword) {
      return;
    }

    registerMutation.mutate({ full_name: fullName, username, password });
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 8 } }}>
      <Paper elevation={3} sx={{ p: { xs: 3, sm: 5 }, borderRadius: 3 }}>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5}>
            <Box>
              <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
                Create your account
              </Typography>
              <Typography color="text.secondary">Get started with your link analytics.</Typography>
            </Box>
            {passwordMismatch && <Alert severity="error">Passwords do not match.</Alert>}
            {registerMutation.error && (
              <Alert severity="error">
                {registerMutation.error instanceof Error
                  ? registerMutation.error.message
                  : "Something went wrong. Please try again."}
              </Alert>
            )}
            {success && <Alert severity="success">{success}</Alert>}
            <TextField
              label="Full name"
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              fullWidth
            />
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
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              slotProps={{ htmlInput: { minLength: 8 } }}
              helperText="Use at least 8 characters."
              fullWidth
            />
            <TextField
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              fullWidth
            />
            <Button type="submit" variant="contained" size="large" disabled={registerMutation.isPending} fullWidth>
              {registerMutation.isPending ? <CircularProgress size={24} color="inherit" /> : "Create account"}
            </Button>
            <Typography color="text.secondary" sx={{ textAlign: "center" }}>
              Already have an account? <Link component={RouterLink} to="/auth">Sign in</Link>
            </Typography>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
}
