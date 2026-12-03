import { useVisitorsStatsQuery } from '@/features/analytics/api/analytics';
import Panel from '@/features/analytics/components/Panel';
import type { AnalyticsRange } from '@/features/analytics/types';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { LineChart } from '@mui/x-charts/LineChart';
import { useMemo, useState } from 'react';

const rangeOptions: { value: AnalyticsRange; label: string; subtitle: string }[] = [
  { value: '7d', label: '7D', subtitle: 'Last 7 days' },
  { value: '30d', label: '30D', subtitle: 'Last 30 days' },
  { value: '6m', label: '6M', subtitle: 'Last 6 months' },
  { value: '1y', label: '1Y', subtitle: 'Last year' },
  { value: 'all', label: 'All', subtitle: 'All time' },
];

const clicksColor = '#1976d2';
const visitorsColor = '#9c27b0';

const monthFormat: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' };
const dayFormat: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };

export default function ClicksOverTimeChart() {
  const [range, setRange] = useState<AnalyticsRange>('30d');
  const { data, error, isPending, isFetching } = useVisitorsStatsQuery(range);

  const selected = rangeOptions.find((option) => option.value === range) ?? rangeOptions[1];

  const dates = useMemo(() => (data?.labels ?? []).map((label) => new Date(label)), [data]);

  const dateFormat = range === '1y' || range === 'all' ? monthFormat : dayFormat;

  return (
    <Panel
      title="Clicks over time"
      subtitle={selected.subtitle}
      action={
        <ToggleButtonGroup
          size="small"
          exclusive
          value={range}
          onChange={(_, value: AnalyticsRange | null) => value && setRange(value)}
        >
          {rangeOptions.map((option) => (
            <ToggleButton key={option.value} value={option.value}>
              {option.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      }
    >
      {error && <Alert severity="error">{error.message}</Alert>}

      {isPending ? (
        <Box sx={{ height: 320, display: 'grid', placeItems: 'center' }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box sx={{ opacity: isFetching ? 0.6 : 1, transition: 'opacity 150ms' }}>
          <LineChart
            height={320}
            xAxis={[
              {
                scaleType: 'time',
                data: dates,
                valueFormatter: (value: Date) => value.toLocaleDateString(undefined, dateFormat),
              },
            ]}
            series={[
              {
                id: 'clicks',
                label: 'Clicks',
                data: data?.visitors ?? [],
                area: true,
                showMark: false,
                color: clicksColor,
              },
              {
                id: 'visitors',
                label: 'Unique visitors',
                data: data?.unique_visitors ?? [],
                area: true,
                showMark: false,
                color: visitorsColor,
              },
            ]}
          />
        </Box>
      )}
    </Panel>
  );
}