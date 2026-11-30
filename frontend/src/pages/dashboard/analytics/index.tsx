import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { useMemo, useState } from 'react';
import LinkInsights from '@/components/analytics/LinkInsights';
import Panel from '@/components/analytics/Panel';
import RankedList from '@/components/analytics/RankedList';
import WorldMap from '@/components/analytics/WorldMap';
import StatCard from '@/components/dashboard/StatCard';
import {
  browsers,
  countries,
  dailyClicks,
  devices,
  hourlyClicks,
  operatingSystems,
  referrers,
} from '@/data/mockAnalytics';
import { useLinksQuery } from '@/features/links/api/links';

type Range = 7 | 30 | 90;

const clicksColor = '#1976d2';
const visitorsColor = '#9c27b0';

const hourLabels = Array.from({ length: 24 }, (_, hour) => `${String(hour).padStart(2, '0')}:00`);

export default function AnalyticsPage() {
  const { data, error } = useLinksQuery();
  const [range, setRange] = useState<Range>(30);

  const links = useMemo(() => data ?? [], [data]);

  const kpi = useMemo(() => {
    const totalClicks = links.reduce((sum, link) => sum + link.total_clicks, 0);
    const active = links.filter((link) => link.is_active).length;
    return {
      totalClicks,
      totalLinks: links.length,
      active,
      inactive: links.length - active,
      average: links.length ? totalClicks / links.length : 0,
    };
  }, [links]);

  const series = useMemo(() => dailyClicks.slice(-range), [range]);
  const sortedCountries = useMemo(
    () => [...countries].sort((a, b) => b.clicks - a.clicks).slice(0, 8),
    [],
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        Analytics
      </Typography>

      {error && <Alert severity="error">{error.message}</Alert>}

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
        }}
      >
        <StatCard label="Total clicks" value={kpi.totalClicks.toLocaleString()} />
        <StatCard label="Total links" value={kpi.totalLinks.toLocaleString()} />
        <StatCard label="Active links" value={kpi.active.toLocaleString()} hint={`${kpi.inactive} inactive`} />
        <StatCard label="Avg. clicks per link" value={kpi.average.toFixed(1)} />
      </Box>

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
            { id: 'clicks', label: 'Clicks', data: series.map((item) => item.clicks), area: true, showMark: false, color: clicksColor, },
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

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' } }}>
        <Panel title="Clicks by region" subtitle="Where your audience is" sample>
          <WorldMap data={countries} />
        </Panel>
        <Panel title="Top countries" subtitle="Ranked by clicks" sample>
          <RankedList items={sortedCountries.map((item) => ({ label: item.name, value: item.clicks }))} />
        </Panel>
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(3, 1fr)' } }}>
        <Panel title="Devices" subtitle="Clicks by device type" sample>
          <PieChart
            height={240}
            series={[
              {
                innerRadius: 60,
                outerRadius: 100,
                paddingAngle: 2,
                cornerRadius: 4,
                data: devices.map((item, index) => ({ id: index, label: item.label, value: item.value })),
              },
            ]}
          />
        </Panel>
        <Panel title="Browsers" subtitle="Clicks by browser" sample>
          <RankedList items={browsers} />
        </Panel>
        <Panel title="Operating systems" subtitle="Clicks by OS" sample>
          <RankedList items={operatingSystems} />
        </Panel>
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' } }}>
        <Panel title="Traffic sources" subtitle="Where clicks come from" sample>
          <RankedList items={referrers} />
        </Panel>
        <Panel title="Clicks by hour" subtitle="Peak activity during the day" sample>
          <BarChart
            height={280}
            hideLegend
            xAxis={[
              {
                scaleType: 'band',
                data: hourLabels,
                tickLabelInterval: (_, index) => index % 3 === 0,
              },
            ]}
            series={[{ label: 'Clicks', data: hourlyClicks }]}
          />
        </Panel>
      </Box>

      <Typography variant="h6">Link insights</Typography>
      <LinkInsights links={links} />
    </Box>
  );
}