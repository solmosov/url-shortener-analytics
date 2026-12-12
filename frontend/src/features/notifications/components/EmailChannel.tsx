import { notificationChannelsApi } from '@/features/notification-channel/api/notificationChannels';
import type { NotificationChannel } from '@/features/notification-channel/types';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useCallback, useEffect, useState, type SubmitEvent } from 'react';
import ChannelCard, { type ChannelStatus } from './ChannelCard';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailChannel() {
  const [channel, setChannel] = useState<NotificationChannel | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);

  const load = useCallback(
    () =>
      notificationChannelsApi.list().then((channels) => {
        setChannel(channels.find((item) => item.channel === 'EMAIL') ?? null);
      }),
    [],
  );

  useEffect(() => {
    load()
      .catch(() => setRequestError('Failed to load email settings.'))
      .finally(() => setLoading(false));
  }, [load]);

  if (loading) return null;

  const address = channel?.email ?? '';
  const connected = channel?.email_connected ?? false;
  const enabled = connected && (channel?.enabled ?? false);
  const value = draft ?? address;
  const trimmed = value.trim();
  const valid = emailPattern.test(trimmed);
  const dirty = draft !== null && trimmed !== address;
  const showError = draft !== null && trimmed !== '' && !valid;

  let status: ChannelStatus = { label: 'No address', color: 'default' };
  if (connected) status = enabled ? { label: 'Active', color: 'success' } : { label: 'Off', color: 'default' };
  else if (address) status = { label: 'Not connected', color: 'default' };

  const runRequest = async (request: () => Promise<void>, errorMessage: string) => {
    setPending(true);
    setRequestError(null);

    try {
      await request();
      await load();
      setDraft(null);
    } catch {
      setRequestError(errorMessage);
    } finally {
      setPending(false);
    }
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!dirty || !valid || pending) return;
    void runRequest(
      () => notificationChannelsApi.emailConnect(trimmed),
      'Failed to save email. Please try again.',
    );
  };

  const handleToggle = () => {
    void runRequest(
      () => notificationChannelsApi.toggle('EMAIL'),
      'Failed to update email notifications.',
    );
  };

  const handleDisconnect = () => {
    void runRequest(
      () => notificationChannelsApi.emailDisconnect(),
      'Failed to disconnect email.',
    );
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
            setRequestError(null);
          }}
          error={showError || requestError !== null}
          helperText={showError ? 'Enter a valid email address' : (requestError ?? undefined)}
          sx={{ flex: 1, maxWidth: 360 }}
        />
        <Button type="submit" variant="contained" loading={pending} disabled={!dirty || !valid} sx={{ height: 40 }}>
          Save
        </Button>
      </Box>
      {connected && (
        <Button
          type="button"
          variant="outlined"
          color="error"
          onClick={handleDisconnect}
          disabled={pending}
          sx={{ height: 40 }}
        >
          Disconnect
        </Button>
      )}
    </ChannelCard>
  );
}