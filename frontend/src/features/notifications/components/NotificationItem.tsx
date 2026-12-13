import Box from '@mui/material/Box';
import ListItemButton from '@mui/material/ListItemButton';
import Typography from '@mui/material/Typography';
import type { AppNotification } from '../types';

interface Props {
  item: AppNotification;
  onRead: (id: string) => void;
}

export default function NotificationItem({ item, onRead }: Props) {
  const unread = !item.read_at;

  return (
    <ListItemButton
      divider
      onClick={() => unread && onRead(item.id)}
      sx={{ alignItems: 'flex-start', gap: 1.5, bgcolor: unread ? 'action.hover' : 'transparent' }}
    >
      <Box
        aria-label={unread ? 'Unread' : undefined}
        sx={{
          width: 8,
          height: 8,
          mt: 1,
          flexShrink: 0,
          borderRadius: '50%',
          bgcolor: unread ? 'primary.main' : 'transparent',
        }}
      />
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" sx={{ fontWeight: unread ? 700 : 500 }}>
          {item.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
          {item.content}
        </Typography>
        <Typography variant="caption" color="text.disabled">
          {new Date(item.sent_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
        </Typography>
      </Box>
    </ListItemButton>
  );
}