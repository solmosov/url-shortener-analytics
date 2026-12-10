import { useNotificationChannels } from '@/features/notification-channel/hooks/useNotificationChannels';
import BrowserChannel from '@/features/notifications/components/BrowserChannel';
import DeliverySchedule from '@/features/notifications/components/DeliverySchedule';
import EmailChannel from '@/features/notifications/components/EmailChannel';
import EventsSection from '@/features/notifications/components/EventsSection';
import TelegramChannel from '@/features/notifications/components/TelegramChannel';
import { useNotificationSettings } from '@/features/notifications/hooks/useNotificationSettings';
import { useSlowIndicator } from '@/hooks/useSlowIndicator';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import ScheduleIcon from '@mui/icons-material/Schedule';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Skeleton from '@mui/material/Skeleton';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { useIsMutating } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router';

const tabs = [
  {
    value: 'channels',
    label: 'Channels',
    icon: <CampaignOutlinedIcon fontSize="small" />,
    content: (
      <>
        <BrowserChannel />
        <TelegramChannel />
        <EmailChannel />
      </>
    ),
  },
  {
    value: 'events',
    label: 'Events',
    icon: <NotificationsActiveOutlinedIcon fontSize="small" />,
    content: <EventsSection />,
  },
  {
    value: 'schedule',
    label: 'Delivery time',
    icon: <ScheduleIcon fontSize="small" />,
    content: <DeliverySchedule />,
  },
] satisfies { value: string; label: string; icon: ReactNode; content: ReactNode }[];

type TabValue = (typeof tabs)[number]['value'];

function isTabValue(value: string | null): value is TabValue {
  return tabs.some((tab) => tab.value === value);
}

export default function NotificationsPage() {
  const { settings, isLoading, error, saveError } = useNotificationSettings();
  const { activeCount, total } = useNotificationChannels();
  const isMutating = useIsMutating() > 0;
  const isSlow = useSlowIndicator(isLoading || isMutating);
  const [searchParams, setSearchParams] = useSearchParams();

  const param = searchParams.get('tab');
  const current: TabValue = isTabValue(param) ? param : tabs[0].value;
  const activeTab = tabs.find((tab) => tab.value === current) ?? tabs[0];

  const handleChange = (_: unknown, value: TabValue) => {
    setSearchParams(value === tabs[0].value ? {} : { tab: value }, { replace: true });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 840 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Decide where and when you want to be notified.
          </Typography>
        </Box>
        {settings && total > 0 && (
          <Chip
            variant="outlined"
            color={activeCount > 0 ? 'success' : 'default'}
            label={`${activeCount} of ${total} channels on`}
          />
        )}
      </Box>

      {error && <Alert severity="error">{error.message}</Alert>}
      {saveError && <Alert severity="error">Could not save your changes. Please try again.</Alert>}
      {isSlow && (
        <Alert severity="info" icon={<CircularProgress size={18} color="inherit" />}>
          {isLoading
            ? 'Loading is taking longer than usual. Please wait…'
            : 'Saving is taking longer than usual. Please keep this page open.'}
        </Alert>
      )}

      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={current}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          aria-label="Notification sections"
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.label}
              icon={tab.icon}
              iconPosition="start"
              id={`notifications-tab-${tab.value}`}
              aria-controls={`notifications-panel-${tab.value}`}
              sx={{ minHeight: 48 }}
            />
          ))}
        </Tabs>
      </Box>

      <Box
        role="tabpanel"
        id={`notifications-panel-${activeTab.value}`}
        aria-labelledby={`notifications-tab-${activeTab.value}`}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        {isLoading ? (
          <>
            <Skeleton variant="rounded" height={120} />
            <Skeleton variant="rounded" height={120} />
            <Skeleton variant="rounded" height={120} />
          </>
        ) : (
          activeTab.content
        )}
      </Box>
    </Box>
  );
}