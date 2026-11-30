import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useMemo } from 'react';
import ClicksChart from '@/components/dashboard/ClickChart';
import ShortenForm from '@/components/dashboard/ShortenForm';
import StatCard from '@/components/dashboard/StatCard';
import TopLinks from '@/components/dashboard/TopLinks';
import RecentLinksTable from '@/components/dashboard/RecentLinksTable';
import { useAnalyticsTotalsQuery } from '@/features/analytics/api/analytics';

export default function HomePage() {
  const { data } = useAnalyticsTotalsQuery();

  const stats = useMemo(() => {
    const totals = data;
    return [
      { label: 'Total visitors', value: (totals?.total_visitors ?? 0).toLocaleString() },
      { label: 'Unique visitors', value: (totals?.unique_visitors ?? 0).toLocaleString() },
      { label: 'Total links', value: (totals?.total_links ?? 0).toLocaleString() },
      {
        label: 'Active links',
        value: (totals?.active_links ?? 0).toLocaleString(),
        hint: `${totals?.inactive_links ?? 0} inactive`,
      },
    ];
  }, [data]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        Dashboard
      </Typography>

      <ShortenForm />

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
        }}
      >
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' } }}>
        <ClicksChart />
        <TopLinks />
      </Box>

      <RecentLinksTable />
    </Box>
  );
}