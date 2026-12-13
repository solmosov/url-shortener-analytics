import { useConnectEmail, useDisconnectEmail } from '@/features/notification-channel/hooks/useEmailChannel';
import { useNotificationChannels } from '@/features/notification-channel/hooks/useNotificationChannels';
import { useToggleNotificationChannel } from '@/features/notification-channel/hooks/useToggleNotificationChannel';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState, type SubmitEvent } from 'react';
import ChannelCard, { type ChannelStatus } from './ChannelCard';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailChannel() {
  const { channels, isLoading, error } = useNotificationChannels();
  const connect = useConnectEmail();
  const disconnect = useDisconnectEmail();
  const toggle = useToggleNotificationChannel();
  const [draft, setDraft] = useState<string | null>(null);

  if (isLoading) return null;

  const channel = channels.find((item) => item.channel === 'EMAIL');
  const address = channel?.email ?? '';
  const connected = channel?.email_connected ?? false;
  const enabled = connected && (channel?.enabled ?? false);
  const pending = connect.isPending || disconnect.isPending || toggle.isPending;
  const value = draft ?? address;
  const trimmed = value.trim();
  const valid = emailPattern.test(trimmed);
  const dirty = draft !== null && trimmed !== address;
  const showError = draft !== null && trimmed !== '' && !valid;

  let requestError: string | null = null;
  if (error) requestError = 'Failed to load email settings.';
  if (connect.isError) requestError = 'Failed to save email. Please try again.';
  if (toggle.isError) requestError = 'Failed to update email notifications.';
  if (disconnect.isError) requestError = 'Failed to disconnect email.';

  let status: ChannelStatus = { label: 'No address', color: 'default' };
  if (connected) status = enabled ? { label: 'Active', color: 'success' } : { label: 'Off', color: 'default' };
  else if (address) status = { label: 'Not connected', color: 'default' };

  const resetErrors = () => {
    connect.reset();
    disconnect.reset();
    toggle.reset();
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!dirty || !valid || pending) return;
    resetErrors();
    connect.mutate(trimmed, { onSuccess: () => setDraft(null) });
  };

  const handleToggle = () => {
    resetErrors();
    toggle.mutate('EMAIL');
  };

  const handleDisconnect = () => {
    resetErrors();
    disconnect.mutate(undefined, { onSuccess: () => setDraft(null) });
  };

  return (
    <ChannelCard
      icon={<EmailOutlinedIcon />}
      title="Email"
      description="Receive notifications and summaries in your inbox."
      enabled={enabled}
      onToggle={handleToggle}
      toggleDisabled={!connected || pending}
      status={status}
    >
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', mb: 2 }}>
        <TextField
          size="small"
          type="email"
          label="Email address"
          autoComplete="email"
          value={value}
          disabled={pending}
          onChange={(event) => {
            setDraft(event.target.value);
            resetErrors();
          }}
          error={showError || requestError !== null}
          helperText={showError ? 'Enter a valid email address' : (requestError ?? undefined)}
          sx={{ flex: 1, maxWidth: 360 }}
        />
        <Button type="submit" variant="contained" loading={connect.isPending} disabled={!dirty || !valid || pending} sx={{ height: 40 }}>
          Save
        </Button>
      </Box>
      {connected && (
        <Button
          type="button"
          variant="outlined"
          color="error"
          onClick={handleDisconnect}
          loading={disconnect.isPending}
          disabled={pending}
          sx={{ height: 40 }}
        >
          Disconnect
        </Button>
      )}
    </ChannelCard>
  );
}