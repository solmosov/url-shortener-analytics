import { dailyClicks } from '@/data/mockAnalytics';
import Panel from '@/features/analytics/components/Panel';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { LineChart } from '@mui/x-charts/LineChart';
import { useMemo, useState } from 'react';

type Range = '7d' | '30d' | '6m' | '1y' | 'all';

const rangeOptions: { value: Range; label: string; subtitle: string; days: number | null }[] = [
  { value: '7d', label: '7D', subtitle: 'Last 7 days', days: 7 },
  { value: '30d', label: '30D', subtitle: 'Last 30 days', days: 30 },
  { value: '6m', label: '6M', subtitle: 'Last 6 months', days: 180 },
  { value: '1y', label: '1Y', subtitle: 'Last year', days: 365 },
  { value: 'all', label: 'All', subtitle: 'All time', days: null },
];

const clicksColor = '#1976d2';
const visitorsColor = '#9c27b0';

export default function ClicksOverTimeChart() {
  const [range, setRange] = useState<Range>('30d');

  const selected = useMemo(
    () => rangeOptions.find((option) => option.value === range) ?? rangeOptions[1],
    [range],
  );

  const series = useMemo(
    () => (selected.days === null ? dailyClicks : dailyClicks.slice(-selected.days)),
    [selected],
  );

  return (
    <Panel
      title="Clicks over time"
      subtitle={selected.subtitle}
      sample
      action={
        <ToggleButtonGroup
          size="small"
          exclusive
          value={range}
          onChange={(_, value: Range | null) => value && setRange(value)}
        >
          {rangeOptions.map((option) => (
            <ToggleButton key={option.value} value={option.value}>
              {option.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      }
    >
      <LineChart
        height={320}
        xAxis={[{ scaleType: 'time', data: series.map((item) => item.date) }]}
        series={[
          {
            id: 'clicks',
            label: 'Clicks',
            data: series.map((item) => item.clicks),
            area: true,
            showMark: false,
            color: clicksColor,
          },
          {
            id: 'visitors',
            label: 'Unique visitors',
            data: series.map((item) => item.visitors),
            area: true,
            showMark: false,
            color: visitorsColor,
          },
        ]}
      />
    </Panel>
  );
}