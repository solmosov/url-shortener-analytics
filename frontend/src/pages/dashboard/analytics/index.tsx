import StatCard from '@/components/dashboard/StatCard';
import {
  countries
} from '@/data/mockAnalytics';
import { useAnalyticsTotalsQuery } from '@/features/analytics/api/analytics';
import BrowsersList from '@/features/analytics/components/BrowserList';
import ClicksOverTimeChart from '@/features/analytics/components/ClicksOverTimeChart';
import DeviceTypeChart from '@/features/analytics/components/DeviceTypeChart';
import HourlyClicksChart from '@/features/analytics/components/HourlyClicksChart';
import OperatingSystemsList from '@/features/analytics/components/OperatingSystemsList';
import Panel from '@/features/analytics/components/Panel';
import RankedList from '@/features/analytics/components/RankedList';
import TrafficSourcesList from '@/features/analytics/components/TrafficSourcesList';
import WorldMap from '@/features/analytics/components/WorldMap';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useMemo } from 'react';


export default function AnalyticsPage() {
  const { data: totals, error: totalsError } = useAnalyticsTotalsQuery();


  const sortedCountries = useMemo(
    () => [...countries].sort((a, b) => b.clicks - a.clicks).slice(0, 8),
    [],
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        Analytics
      </Typography>

      {/* {(error || totalsError) && <Alert severity="error">{(error ?? totalsError)?.message}</Alert>} */}
      {(totalsError) && <Alert severity="error">{(totalsError)?.message}</Alert>}

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
        }}
      >
        <StatCard label="Total visitors" value={(totals?.total_visitors ?? 0).toLocaleString()} />
        <StatCard label="Unique visitors" value={(totals?.unique_visitors ?? 0).toLocaleString()} />
        <StatCard label="Total links" value={(totals?.total_links ?? 0).toLocaleString()} />
        <StatCard
          label="Active links"
          value={(totals?.active_links ?? 0).toLocaleString()}
          hint={`${totals?.inactive_links ?? 0} inactive`}
        />
      </Box>


      <ClicksOverTimeChart />

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' } }}>
        <Panel title="Clicks by region" subtitle="Where your audience is" sample>
          <WorldMap data={countries} />
        </Panel>
        <Panel title="Top countries" subtitle="Ranked by clicks" sample>
          <RankedList items={sortedCountries.map((item) => ({ label: item.name, value: item.clicks }))} />
        </Panel>
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(3, 1fr)' } }}>
        <DeviceTypeChart />
        <BrowsersList />
        <OperatingSystemsList />
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' } }}>
        <TrafficSourcesList />
        <HourlyClicksChart />
      </Box>

      {/* <Typography variant="h6">Link insights</Typography> */}
      {/* <LinkInsights links={links} /> */}
    </Box>
  );
}