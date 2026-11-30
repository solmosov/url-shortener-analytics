import { useState, type SubmitEvent } from "react";
import { Alert, Box, Button, CircularProgress, Link, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";
import { useLoginMutation } from "../../api/auth";

export default function FormLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const loginMutation = useLoginMutation();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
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
        {loginMutation.error && <Alert severity="error">{loginMutation.error.message}</Alert>}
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