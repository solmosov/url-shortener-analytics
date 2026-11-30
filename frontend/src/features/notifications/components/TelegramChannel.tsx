import TelegramIcon from '@mui/icons-material/Telegram';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { useNotificationSettings } from '../hooks/useNotificationSettings';
import ChannelCard, { type ChannelStatus } from './ChannelCard';
import TelegramConnectDialog from './TelegramConnectDialog';

export default function TelegramChannel() {
  const { settings, updateChannel } = useNotificationSettings();
  const [dialogOpen, setDialogOpen] = useState(false);

  if (!settings) return null;

  const { enabled, connected, username } = settings.channels.telegram;

  let status: ChannelStatus = { label: 'Not connected', color: 'default' };
  if (connected) status = enabled ? { label: 'Active', color: 'success' } : { label: 'Off', color: 'default' };

  const handleDisconnect = () => {
    updateChannel('telegram', { connected: false, enabled: false, username: null });
  };

  return (
    <>
      <ChannelCard
        icon={<TelegramIcon />}
        title="Telegram"
        description="Get messages from our bot in your Telegram chat."
        enabled={connected && enabled}
        onToggle={(checked) => updateChannel('telegram', { enabled: checked })}
        toggleDisabled={!connected}
        status={status}
      >
        {connected ? (
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              {username ? `Connected as ${username}` : 'Telegram account connected'}
            </Typography>
            <Button size="small" color="error" onClick={handleDisconnect}>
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
          onConnected={(name) => updateChannel('telegram', { connected: true, enabled: true, username: name })}
        />
      )}
    </>
  );
}