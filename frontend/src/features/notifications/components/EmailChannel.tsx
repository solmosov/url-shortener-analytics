import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState, type SubmitEvent } from 'react';
import { useNotificationSettings } from '../hooks/useNotificationSettings';
import ChannelCard, { type ChannelStatus } from './ChannelCard';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailChannel() {
  const { settings, updateChannel } = useNotificationSettings();
  const [draft, setDraft] = useState<string | null>(null);

  if (!settings) return null;

  const { enabled, address } = settings.channels.email;
  const value = draft ?? address;
  const trimmed = value.trim();
  const valid = emailPattern.test(trimmed);
  const dirty = draft !== null && trimmed !== address;
  const showError = draft !== null && trimmed !== '' && !valid;
  const hasAddress = address !== '';

  let status: ChannelStatus = { label: 'No address', color: 'default' };
  if (hasAddress) status = enabled ? { label: 'Active', color: 'success' } : { label: 'Off', color: 'default' };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!dirty || !valid) return;
    updateChannel('email', { address: trimmed, enabled: enabled || !hasAddress });
    setDraft(null);
  };

  return (
    <ChannelCard
      icon={<EmailOutlinedIcon />}
      title="Email"
      description="Receive notifications and summaries in your inbox."
      enabled={hasAddress && enabled}
      onToggle={(checked) => updateChannel('email', { enabled: checked })}
      toggleDisabled={!hasAddress}
      status={status}
    >
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
        <TextField
          size="small"
          type="email"
          label="Email address"
          autoComplete="email"
          value={value}
          onChange={(event) => setDraft(event.target.value)}
          error={showError}
          helperText={showError ? 'Enter a valid email address' : undefined}
          sx={{ flex: 1, maxWidth: 360 }}
        />
        <Button type="submit" variant="contained" disabled={!dirty || !valid} sx={{ height: 40 }}>
          Save
        </Button>
      </Box>
    </ChannelCard>
  );
}