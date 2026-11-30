import { usePreferences } from '@/features/settings/hooks/usePreferences';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import SettingsSection from './SettingsSection';

const expiryOptions = [
  { value: 0, label: 'Never expires' },
  { value: 1, label: '1 day' },
  { value: 7, label: '7 days' },
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
  { value: 365, label: '1 year' },
];

export default function PreferencesSection() {
  const { preferences, update } = usePreferences();

  return (
    <SettingsSection
      title="Preferences"
      description="Defaults for new links and notifications."
      badge="This browser"
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          select
          size="small"
          label="Default link expiration"
          value={preferences.defaultExpiryDays}
          onChange={(event) => update('defaultExpiryDays', Number(event.target.value))}
          sx={{ maxWidth: 280 }}
        >
          {expiryOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <Box>
          <FormControlLabel
            control={
              <Switch
                checked={preferences.notifyExpiring}
                onChange={(event) => update('notifyExpiring', event.target.checked)}
              />
            }
            label="Notify me when a link is about to expire"
          />
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', ml: 6 }}>
            Shown on the dashboard 7 days before expiration.
          </Typography>
        </Box>

        <FormControlLabel
          control={
            <Switch
              checked={preferences.weeklySummary}
              onChange={(event) => update('weeklySummary', event.target.checked)}
            />
          }
          label="Weekly performance summary"
        />
      </Box>
    </SettingsSection>
  );
}