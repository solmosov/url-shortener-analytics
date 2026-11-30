import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { useBrowserPermission } from '../hooks/useBrowserPermission';
import { useNotificationSettings } from '../hooks/useNotificationSettings';
import ChannelCard, { type ChannelStatus } from './ChannelCard';

export default function BrowserChannel() {
  const { settings, updateChannel } = useNotificationSettings();
  const { permission, request } = useBrowserPermission();

  if (!settings) return null;

  const { enabled } = settings.channels.browser;
  const unsupported = permission === 'unsupported';
  const blocked = permission === 'denied';
  const active = enabled && permission === 'granted';

  let status: ChannelStatus = { label: 'Off', color: 'default' };
  if (unsupported) status = { label: 'Not supported', color: 'default' };
  else if (blocked) status = { label: 'Blocked', color: 'warning' };
  else if (active) status = { label: 'Active', color: 'success' };

  const handleToggle = async (checked: boolean) => {
    if (!checked) {
      updateChannel('browser', { enabled: false });
      return;
    }
    if (permission === 'granted') {
      updateChannel('browser', { enabled: true });
      return;
    }
    const result = await request();
    updateChannel('browser', { enabled: result === 'granted' });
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
      toggleDisabled={unsupported || blocked}
      status={status}
    >
      {unsupported && (
        <Alert severity="info">This browser does not support notifications.</Alert>
      )}
      {blocked && (
        <Alert severity="warning">
          Notifications are blocked for this site. Allow them in your browser settings to enable this channel.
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