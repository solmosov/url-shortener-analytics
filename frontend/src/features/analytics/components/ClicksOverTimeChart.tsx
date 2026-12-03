import { dailyClicks } from '@/data/mockAnalytics';
import Panel from '@/features/analytics/components/Panel';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { LineChart } from '@mui/x-charts/LineChart';
import { useMemo, useState } from 'react';

type Range = 7 | 30 | 90;

const clicksColor = '#1976d2';
const visitorsColor = '#9c27b0';

export default function ClicksOverTimeChart() {
  const [range, setRange] = useState<Range>(30);

  const series = useMemo(() => dailyClicks.slice(-range), [range]);

  return (
    <Panel
      title="Clicks over time"
      subtitle={`Last ${range} days`}
      sample
      action={
        <ToggleButtonGroup
          size="small"
          exclusive
          value={range}
          onChange={(_, value: Range | null) => value && setRange(value)}
        >
          <ToggleButton value={7}>7D</ToggleButton>
          <ToggleButton value={30}>30D</ToggleButton>
          <ToggleButton value={90}>90D</ToggleButton>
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