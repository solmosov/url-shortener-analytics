import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

export type ChannelStatus = { label: string; color: 'default' | 'success' | 'warning' };

type ChannelCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: (checked: boolean) => void | Promise<void>;
  toggleDisabled?: boolean;
  status?: ChannelStatus;
  children?: ReactNode;
};

export default function ChannelCard({
  icon,
  title,
  description,
  enabled,
  onToggle,
  toggleDisabled,
  status,
  children,
}: ChannelCardProps) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              flexShrink: 0,
              display: 'grid',
              placeItems: 'center',
              borderRadius: 1.5,
              bgcolor: 'action.hover',
            }}
          >
            {icon}
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
              <Typography variant="h6">{title}</Typography>
              {status && <Chip size="small" variant="outlined" color={status.color} label={status.label} />}
            </Box>
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          </Box>
          <Switch
            checked={enabled}
            disabled={toggleDisabled}
            onChange={(event) => onToggle(event.target.checked)}
            slotProps={{ input: { 'aria-label': `Enable ${title} notifications` } }}
          />
        </Box>
        {children && <Box sx={{ mt: 2, ml: { sm: 7 } }}>{children}</Box>}
      </CardContent>
    </Card>
  );
}