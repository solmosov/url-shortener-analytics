import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

type SettingsSectionProps = {
  title: string;
  description?: string;
  badge?: string;
  danger?: boolean;
  children: ReactNode;
};

export default function SettingsSection({ title, description, badge, danger, children }: SettingsSectionProps) {
  return (
    <Card variant="outlined" sx={{ borderColor: danger ? 'error.main' : undefined }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h6" color={danger ? 'error' : 'text.primary'}>
            {title}
          </Typography>
          {badge && <Chip size="small" variant="outlined" label={badge} />}
        </Box>
        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {description}
          </Typography>
        )}
        {!description && <Box sx={{ mb: 2 }} />}
        {children}
      </CardContent>
    </Card>
  );
}