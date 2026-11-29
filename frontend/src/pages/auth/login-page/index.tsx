import { Paper, Container } from "@mui/material";
import FormLogin from "../../../features/auth/components/FormLogin";

export default function LoginPage() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 8 } }}>
      <Paper elevation={3} sx={{ p: { xs: 3, sm: 5 }, borderRadius: 3 }}>
        <FormLogin />
      </Paper>
    </Container>
  );
}
