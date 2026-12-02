import { useVisitorsBySourceQuery } from '@/features/analytics/api/analytics';
import Panel from '@/features/analytics/components/Panel';
import RankedList from '@/features/analytics/components/RankedList';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { useMemo } from 'react';

const sourceLabels: Record<string, string> = {
  DIRECT: 'Direct',
  TELEGRAM: 'Telegram',
  GOOGLE: 'Google',
  INSTAGRAM: 'Instagram',
  X: 'X',
  LINKEDIN: 'LinkedIn',
  FACEBOOK: 'Facebook',
  WHATSAPP: 'WhatsApp',
  TIKTOK: 'TikTok',
  YOUTUBE: 'YouTube',
  REDDIT: 'Reddit',
  OTHER: 'Other',
};

export default function TrafficSourcesList() {
  const { data, isLoading, error } = useVisitorsBySourceQuery();

  const items = useMemo(
    () =>
      [...(data ?? [])]
        .sort((a, b) => b.total - a.total)
        .map((item) => ({
          label: sourceLabels[item.source] ?? item.source,
          value: item.total,
        })),
    [data],
  );

  return (
    <Panel title="Traffic sources" subtitle="Where visitors come from">
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress size={28} />
        </Box>
      ) : error ? (
        <Alert severity="error">{error.message}</Alert>
      ) : items.length === 0 ? (
        <Typography color="text.secondary" sx={{ py: 6, textAlign: 'center' }}>
          No data
        </Typography>
      ) : (
        <RankedList items={items} />
      )}
    </Panel>
  );
}