import { usePushSubscription } from '@/features/notification-devices/hooks/usePushSubscription';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { useBrowserPermission } from '../hooks/useBrowserPermission';
import ChannelCard, { type ChannelStatus } from './ChannelCard';
import { useNotificationChannels } from '@/features/notification-channel/hooks/useNotificationChannels';
import { useToggleNotificationChannel } from '@/features/notification-channel/hooks/useToggleNotificationChannel';

export default function BrowserChannel() {
  const { channels, isLoading } = useNotificationChannels();
  const toggleChannel = useToggleNotificationChannel();
  const { permission, request } = useBrowserPermission();
  const { subscribe, unsubscribe, isPending: subscriptionPending, error } = usePushSubscription();

  if (isLoading) return null;

  const serverEnabled = channels.find((item) => item.channel === 'PUSH')?.enabled ?? false;
  const unsupported = permission === 'unsupported';
  const blocked = permission === 'denied';
  const active = serverEnabled && permission === 'granted';
  const pending = subscriptionPending || toggleChannel.isPending;

  let status: ChannelStatus = { label: 'Off', color: 'default' };
  if (unsupported) status = { label: 'Not supported', color: 'default' };
  else if (blocked) status = { label: 'Blocked', color: 'warning' };
  else if (pending) status = { label: 'Connecting', color: 'default' };
  else if (active) status = { label: 'Active', color: 'success' };

  const syncServer = async (value: boolean) => {
    if (value !== serverEnabled) {
      await toggleChannel.mutateAsync('PUSH');
    }
  };

  const handleToggle = async (checked: boolean) => {
    try {
      if (!checked) {
        await unsubscribe();
        await syncServer(false);
        return;
      }

      if (permission !== 'granted') {
        const result = await request();
        if (result !== 'granted') {
          await syncServer(false);
          return;
        }
      }

      const subscribed = await subscribe();
      await syncServer(subscribed);
    } catch {
      return;
    }
  };

  const sendTest = () => {
    new Notification('Test notification', { body: 'Browser notifications are working.' });
  };

  return (
    <ChannelCard
      icon={<LanguageOutlinedIcon />}
      title="Browser"
      description="Push notifications on this device while you use your browser."
      enabled={active}
      onToggle={handleToggle}
      toggleDisabled={unsupported || blocked || pending}
      status={status}
    >
      {unsupported && <Alert severity="info">This browser does not support notifications.</Alert>}
      {blocked && (
        <Alert severity="warning">
          Notifications are blocked for this site. Allow them in your browser settings to enable this channel.
        </Alert>
      )}
      {error && <Alert severity="error">{error}</Alert>}
      {toggleChannel.isError && (
        <Alert severity="error" onClose={() => toggleChannel.reset()}>
          Could not update the channel. Please try again.
        </Alert>
      )}
      {active && (
        <Button size="small" variant="outlined" onClick={sendTest}>
          Send test notification
        </Button>
      )}
    </ChannelCard>
  );
}