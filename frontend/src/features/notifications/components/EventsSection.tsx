import { useNotificationPreferences } from '@/features/notification-preferences/hooks/useNotificationPreferences';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { channelIds, channelLabels, eventDefinitions } from '../constants';

export default function EventsSection() {
  const { data: preferences } = useNotificationPreferences();

  if (!preferences) return null;

  return (
    <Card variant="outlined">
      <CardContent sx={{ pb: 1 }}>
        <Typography variant="h6">Events</Typography>
        <Typography variant="body2" color="text.secondary">
          See which events are sent to each channel. Channels that are off are unavailable.
        </Typography>
      </CardContent>
      <TableContainer>
        <Table size="small" sx={{ minWidth: 520 }}>
          <TableHead>
            <TableRow>
              <TableCell>Event</TableCell>
              {channelIds.map((channel) => (
                <TableCell key={channel} align="center">
                  {channelLabels[channel]}
                  {!preferences.channels[channel].enabled && (
                    <Typography variant="caption" color="text.disabled" sx={{ display: 'block' }}>
                      Off
                    </Typography>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {eventDefinitions.map((event) => (
              <TableRow key={event.id} hover>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {event.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {event.description}
                  </Typography>
                </TableCell>
                {channelIds.map((channel) => (
                  <TableCell key={channel} align="center">
                    <Checkbox
                      checked={preferences.events[event.id]?.[channel] ?? false}
                      disabled
                      slotProps={{ input: { 'aria-label': `${event.label} via ${channelLabels[channel]}` } }}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}