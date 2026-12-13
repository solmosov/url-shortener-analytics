import NotificationsIcon from '@mui/icons-material/Notifications';
import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import {
  useInfiniteNotificationsQuery,
  useMarkAllReadMutation,
  useMarkReadMutation,
} from '../api/notification';
import NotificationItem from './NotificationItem';

export default function NotificationBell() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const { data, isPending, isError, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteNotificationsQuery();
  const markRead = useMarkReadMutation();
  const markAllRead = useMarkAllReadMutation();

  const items = data?.pages.flatMap((page) => page.content) ?? [];
  const unreadCount = items.filter((item) => !item.read_at).length;

  return (
    <>
      <IconButton
        size="large"
        color="inherit"
        aria-label={`Notifications, ${unreadCount} unread`}
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        <Badge badgeContent={unreadCount} max={9} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { mt: 1, width: 360, maxWidth: 'calc(100vw - 32px)' } } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.5 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Notifications
          </Typography>
          <Button
            size="small"
            disabled={items.length === 0 || markAllRead.isPending}
            onClick={() => markAllRead.mutate()}
          >
            Mark all as read
          </Button>
        </Box>

        {(markRead.isError || markAllRead.isError) && (
          <Alert severity="error">Could not mark as read. Please try again.</Alert>
        )}
        {isError && <Alert severity="error">Could not load notifications.</Alert>}

        <Box sx={{ maxHeight: 420, overflowY: 'auto' }}>
          {isPending ? (
            <Box sx={{ display: 'grid', placeItems: 'center', py: 4 }}>
              <CircularProgress size={24} />
            </Box>
          ) : items.length === 0 ? (
            !isError && (
              <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
                No notifications yet
              </Typography>
            )
          ) : (
            <List disablePadding>
              {items.map((item) => (
                <NotificationItem key={item.id} item={item} onRead={markRead.mutate} />
              ))}
            </List>
          )}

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