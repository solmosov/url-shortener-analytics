import CheckIcon from '@mui/icons-material/Check';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import type { AppNotification } from '../types';

interface Props {
  item: AppNotification;
  onRead: (id: string) => void;
}

const relativeFormat = new Intl.RelativeTimeFormat('en-US', { numeric: 'auto' });

function formatRelative(value: string) {
  const minutes = Math.round((Date.parse(value) - Date.now()) / 60_000);
  if (Math.abs(minutes) < 60) return relativeFormat.format(minutes, 'minute');

  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return relativeFormat.format(hours, 'hour');

  return relativeFormat.format(Math.round(hours / 24), 'day');
}

export default function NotificationItem({ item, onRead }: Props) {
  const unread = !item.read_at;

  return (
    <ListItem
      divider
      sx={{
        display: 'block',
        px: 2,
        py: 1.5,
        borderLeft: 4,
        borderLeftColor: unread ? 'primary.main' : 'transparent',
        bgcolor: unread ? 'action.hover' : 'transparent',
      }}
    >
      <Typography
        variant="body2"
        color={unread ? 'text.primary' : 'text.secondary'}
        sx={{ fontWeight: unread ? 700 : 500 }}
      >
        {item.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
        {item.content}
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 32, mt: 0.5 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          title={new Date(item.sent_at).toLocaleString('en-US')}
        >
          {formatRelative(item.sent_at)}
        </Typography>

        {unread ? (
          <Button size="small" variant="outlined" startIcon={<CheckIcon />} onClick={() => onRead(item.id)}>
            Mark as read
          </Button>
        ) : (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.disabled' }}>
            <DoneAllIcon fontSize="small" />
            <Typography variant="caption">Read</Typography>
          </Box>
        )}
      </Box>
    </ListItem>
  );
}