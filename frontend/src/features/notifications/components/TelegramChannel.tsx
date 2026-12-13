import { useChannel } from '@/features/notification-channel/hooks/useChannel';
import { useDisconnectTelegram } from '@/features/notification-channel/hooks/useDisconnectTelegram';
import TelegramIcon from '@mui/icons-material/Telegram';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import ChannelCard, { type ChannelStatus } from './ChannelCard';
import TelegramConnectDialog from './TelegramConnectDialog';
import { invalidateChannelQueries } from '@/features/notification-channel/hooks/invalidateChannelQueries';

export default function TelegramChannel() {
  const { channel, isLoading, toggle } = useChannel('TELEGRAM');
  const disconnect = useDisconnectTelegram();
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);

  if (isLoading) return null;

  const connected = channel?.telegram_connected ?? false;
  const active = connected && (channel?.enabled ?? false);
  const pending = toggle.isPending || disconnect.isPending;

  let status: ChannelStatus = { label: 'Not connected', color: 'default' };
  if (connected) status = active ? { label: 'Active', color: 'success' } : { label: 'Off', color: 'default' };

  return (
    <>
      <ChannelCard
        icon={<TelegramIcon />}
        title="Telegram"
        description="Get messages from our bot in your Telegram chat."
        enabled={active}
        onToggle={() => toggle.mutate('TELEGRAM')}
        toggleDisabled={!connected || pending}
        status={status}
      >
        {(toggle.isError || disconnect.isError) && (
          <Alert severity="error">Could not update the channel. Please try again.</Alert>
        )}
        {connected ? (
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Telegram account connected
            </Typography>
            <Button size="small" color="error" disabled={pending} onClick={() => disconnect.mutate()}>
              Disconnect
            </Button>
          </Box>
        ) : (
          <Button size="small" variant="contained" onClick={() => setDialogOpen(true)}>
            Connect Telegram
          </Button>
        )}
      </ChannelCard>

      {dialogOpen && (
        <TelegramConnectDialog
          onClose={() => setDialogOpen(false)}
          onConnected={() => void invalidateChannelQueries(queryClient)}
        />
      )}
    </>
  );
}