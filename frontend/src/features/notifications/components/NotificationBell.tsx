import DoneAllIcon from '@mui/icons-material/DoneAll';
import NotificationsIcon from '@mui/icons-material/Notifications';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import Popover from '@mui/material/Popover';
import Skeleton from '@mui/material/Skeleton';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import {
  useInfiniteNotificationsQuery,
  useMarkAllReadMutation,
  useMarkReadMutation,
  useUnreadCountQuery,
  type NotificationFilter,
} from '../api/notification';
import { useNotificationSync } from '../hooks/useNotificationSync';
import NotificationItem from './NotificationItem';

const tabs: { value: NotificationFilter; label: string; empty: string }[] = [
  { value: 'all', label: 'All', empty: 'No notifications yet' },
  { value: 'unread', label: 'Unread', empty: "You're all caught up" },
  { value: 'read', label: 'Read', empty: 'No read notifications' },
];

export default function NotificationBell() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [filter, setFilter] = useState<NotificationFilter>('all');
  const open = Boolean(anchorEl);
  const { data, isPending, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } =
    useInfiniteNotificationsQuery(filter, open);
  const { data: unread } = useUnreadCountQuery();
  const markRead = useMarkReadMutation();
  const markAllRead = useMarkAllReadMutation();
  useNotificationSync();



  const items = data?.pages.flatMap((page) => page.content) ?? [];
  const unreadCount = unread?.count ?? 0;
  const emptyText = tabs.find((tab) => tab.value === filter)?.empty;

  const renderContent = () => {
    if (isPending) {
      return (
        <Box sx={{ px: 2, py: 1 }}>
          {[0, 1, 2, 3].map((key) => (
            <Box key={key} sx={{ py: 1 }}>
              <Skeleton width="50%" />
              <Skeleton width="85%" />
              <Skeleton width="25%" />
            </Box>
          ))}
        </Box>
      );
    }

    if (items.length === 0) {
      if (isError) return null;

      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, py: 8 }}>
          <NotificationsNoneIcon fontSize="large" color="disabled" />
          <Typography color="text.secondary">{emptyText}</Typography>
        </Box>
      );
    }

    return (
      <List disablePadding>
        {items.map((item) => (
          <NotificationItem key={item.id} item={item} onRead={markRead.mutate} />
        ))}
      </List>
    );
  };

  return (
    <>
      <Tooltip title="Notifications">
        <IconButton
          size="large"
          color="inherit"
          aria-label={`Notifications, ${unreadCount} unread`}
          aria-expanded={open}
          onClick={(event) => setAnchorEl(event.currentTarget)}
        >
          <Badge badgeContent={unreadCount} max={99} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
      </Tooltip>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { mt: 1, width: 400, maxWidth: 'calc(100vw - 32px)' } } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.5 }}>
          <Typography variant="h6">Notifications</Typography>
          <Button
            size="small"
            startIcon={<DoneAllIcon />}
            disabled={unreadCount === 0}
            loading={markAllRead.isPending}
            onClick={() => markAllRead.mutate()}
          >
            Mark all as read
          </Button>
        </Box>

        <Tabs
          value={filter}
          onChange={(_, value: NotificationFilter) => setFilter(value)}
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.value === 'unread' && unreadCount > 0 ? `${tab.label} (${unreadCount})` : tab.label}
            />
          ))}
        </Tabs>

        {(markRead.isError || markAllRead.isError) && (
          <Alert severity="error">Could not mark as read. Please try again.</Alert>
        )}
        {isError && (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={() => refetch()}>
                Retry
              </Button>
            }
          >
            Could not load notifications.
          </Alert>
        )}

        <Box sx={{ height: 'min(420px, 60vh)', overflowY: 'auto' }}>
          {renderContent()}

          {hasNextPage && (
            <Button fullWidth loading={isFetchingNextPage} onClick={() => fetchNextPage()}>
              Load more
            </Button>
          )}
        </Box>
      </Popover>
    </>
  );
}