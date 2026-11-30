import { useVisitorsByBrowsersQuery } from '@/features/analytics/api/analytics';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { useMemo } from 'react';
import Panel from './Panel';
import RankedList from './RankedList';

const formatBrowser = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

export default function BrowsersList() {
  const { data, isLoading, error } = useVisitorsByBrowsersQuery();

  const items = useMemo(
    () =>
      [...(data ?? [])]
        .sort((a, b) => b.total - a.total)
        .map((item) => ({ label: formatBrowser(item.browser), value: item.total })),
    [data],
  );

  return (
    <Panel title="Browsers" subtitle="Visitors by browser">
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