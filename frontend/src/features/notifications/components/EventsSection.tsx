import { useNotificationPreferences } from '@/features/notification-preferences/hooks/useNotificationPreferences';
import {
  updateEventPreferenceKey,
  useUpdateEventPreference,
} from '@/features/notification-preferences/hooks/useUpdateEventPreference';
import type { PreferenceChannel, PreferenceEvent } from '@/features/notification-preferences/types';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import CircularProgress from '@mui/material/CircularProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { useMutationState } from '@tanstack/react-query';
import { useMemo } from 'react';
import { channelIds, channelLabels, eventDefinitions } from '../constants';
import { useNotificationChannels } from '@/features/notification-channel/hooks/useNotificationChannels';
import type { ChannelType } from '@/features/notification-channel/types';

type PendingCell = { event: PreferenceEvent; channel: PreferenceChannel };

export default function EventsSection() {
  const { data: preferences } = useNotificationPreferences();
  const { channels, isLoading: channelsLoading, error: channelsError } = useNotificationChannels();
  const updateEventPreference = useUpdateEventPreference();

  const pendingCells = useMutationState({
    filters: { mutationKey: updateEventPreferenceKey, status: 'pending' },
    select: (mutation) => mutation.state.variables as PendingCell | undefined,
  });

  const enabledByChannel = useMemo(
    () => new Map<ChannelType, boolean>(channels.map((item) => [item.channel, item.enabled])),
    [channels],
  );

  const channelsReady = !channelsLoading && !channelsError;

  const isChannelEnabled = (channel: PreferenceChannel) =>
    enabledByChannel.get(channel.toUpperCase() as ChannelType) ?? false;

  const isCellPending = (event: PreferenceEvent, channel: PreferenceChannel) =>
    pendingCells.some((cell) => cell?.event === event && cell?.channel === channel);

  if (!preferences) return null;

  return (
    <Card variant="outlined">
      <CardContent sx={{ pb: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
          <div>
            <Typography variant="h6">Events</Typography>
            <Typography variant="body2" color="text.secondary">
              Choose which events are sent to each channel. Channels that are off are unavailable.
            </Typography>
          </div>
          {pendingCells.length > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0, color: 'text.secondary' }}>
              <CircularProgress size={14} color="inherit" />
              <Typography variant="caption">Saving…</Typography>
            </Box>
          )}
        </Box>
        {channelsError && <Alert severity="warning">Could not load channel status.</Alert>}
        {updateEventPreference.isError && (
          <Alert severity="error" onClose={() => updateEventPreference.reset()}>
            Could not update this preference. Please try again.
          </Alert>
        )}
      </CardContent>
      <TableContainer>
        <Table size="small" sx={{ minWidth: 520 }}>
          <TableHead>
            <TableRow>
              <TableCell>Event</TableCell>
              {channelIds.map((channel) => (
                <TableCell key={channel} align="center">
                  {channelLabels[channel]}
                  {channelsReady && !isChannelEnabled(channel) && (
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
                {channelIds.map((channel) => {
                  const pending = isCellPending(event.id, channel);
                  return (
                    <TableCell key={channel} align="center">
                      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                        <Checkbox
                          checked={preferences.events[event.id]?.[channel] ?? false}
                          disabled={!isChannelEnabled(channel) || pending}
                          onChange={(changeEvent) =>
                            updateEventPreference.mutate({
                              event: event.id,
                              channel,
                              enabled: changeEvent.target.checked,
                            })
                          }
                          slotProps={{ input: { 'aria-label': `${event.label} via ${channelLabels[channel]}` } }}
                        />
                        {pending && (
                          <CircularProgress
                            size={24}
                            sx={{ position: 'absolute', top: '50%', left: '50%', mt: '-12px', ml: '-12px' }}
                          />
                        )}
                      </Box>
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}