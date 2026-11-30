import useAuth from '@/features/auth/hooks/useAuth';
import LogoutIcon from '@mui/icons-material/Logout';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router';
import SettingsSection from './SettingsSection';

export default function SessionSection() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth/login', { replace: true });
  };

  return (
    <SettingsSection title="Session" description="Sign out of this device.">
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          {user ? `Signed in as ${user.username}` : 'Signed in'}
        </Typography>
        <Button variant="outlined" startIcon={<LogoutIcon />} onClick={handleLogout}>
          Sign out
        </Button>
      </Box>
    </SettingsSection>
  );
}