import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { weekDays } from '../constants';
import { useNotificationSettings } from '../hooks/useNotificationSettings';
import type { Schedule } from '../types';

export default function DeliverySchedule() {
  const { settings, updateSchedule } = useNotificationSettings();

  if (!settings) return null;

  const { schedule } = settings;
  const custom = schedule.mode === 'custom';
  const sameTime = schedule.start === schedule.end;
  const overnight = schedule.end < schedule.start;

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6">Delivery time</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Choose when you want to receive notifications. Anything outside this window is held and delivered when it opens.
        </Typography>

        <FormControl>
          <RadioGroup
            value={schedule.mode}
            onChange={(event) => updateSchedule({ mode: event.target.value as Schedule['mode'] })}
          >
            <FormControlLabel value="anytime" control={<Radio />} label="Anytime" />
            <FormControlLabel value="custom" control={<Radio />} label="Only during these hours" />
          </RadioGroup>
        </FormControl>

        {custom && (
          <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <TextField
                size="small"
                type="time"
                label="From"
                value={schedule.start}
                onChange={(event) => updateSchedule({ start: event.target.value })}
                error={sameTime}
                slotProps={{ inputLabel: { shrink: true } }}
              />
              <TextField
                size="small"
                type="time"
                label="To"
                value={schedule.end}
                onChange={(event) => updateSchedule({ end: event.target.value })}
                error={sameTime}
                helperText={sameTime ? 'Start and end must differ' : undefined}
                slotProps={{ inputLabel: { shrink: true } }}
              />
            </Box>

            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                Days
              </Typography>
              <ToggleButtonGroup
                size="small"
                value={schedule.days}
                onChange={(_, days: number[]) => {
                  if (days.length > 0) updateSchedule({ days });
                }}
                sx={{ flexWrap: 'wrap' }}
              >
                {weekDays.map((day) => (
                  <ToggleButton key={day.value} value={day.value} sx={{ px: 1.5 }}>
                    {day.label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Box>

            <Typography variant="caption" color="text.secondary">
              {overnight ? 'The window runs overnight into the next day. ' : ''}
              Times use your timezone: {schedule.timezone}.
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}