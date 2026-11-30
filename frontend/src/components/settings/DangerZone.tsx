import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import SettingsSection from './SettingsSection';

export default function DangerZone() {
  return (
    <SettingsSection
      title="Danger zone"
      description="Irreversible actions."
      badge="Coming soon"
      danger
    >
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
          Permanently delete your account together with all links and their statistics.
        </Typography>
        <Button variant="outlined" color="error" disabled>
          Delete account
        </Button>
      </Box>
    </SettingsSection>
  );
}