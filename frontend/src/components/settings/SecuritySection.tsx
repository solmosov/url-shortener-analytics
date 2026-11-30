import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import SettingsSection from './SettingsSection';

export default function SecuritySection() {
  return (
    <SettingsSection title="Password" description="Update the password you use to sign in." badge="Coming soon">
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 360 }}>
        <TextField label="Current password" type="password" size="small" autoComplete="current-password" disabled />
        <TextField label="New password" type="password" size="small" autoComplete="new-password" disabled />
        <TextField label="Confirm new password" type="password" size="small" autoComplete="new-password" disabled />
        <Box>
          <Button variant="contained" disabled>
            Update password
          </Button>
        </Box>
      </Box>
    </SettingsSection>
  );
}