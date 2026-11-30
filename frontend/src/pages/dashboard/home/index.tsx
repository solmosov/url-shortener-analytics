import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useMemo } from 'react';
import ClicksChart from '@/components/dashboard/ClickChart';
import ShortenForm from '@/components/dashboard/ShortenForm';
import StatCard from '@/components/dashboard/StatCard';
import TopLinks from '@/components/dashboard/TopLinks';
import RecentLinksTable from '@/components/dashboard/RecentLinksTable';
import { useLinksQuery } from '@/features/links/api/links';

export default function HomePage() {
  const { data } = useLinksQuery();

  const stats = useMemo(() => {
    const links = data ?? [];
    const totalClicks = links.reduce((sum, link) => sum + link.total_clicks, 0);
    const active = links.filter((link) => link.is_active).length;
    return [
      { label: 'Total clicks', value: totalClicks.toLocaleString() },
      { label: 'Total links', value: links.length.toLocaleString() },
      { label: 'Active links', value: active.toLocaleString(), hint: `${links.length - active} inactive` },
      { label: 'Avg. clicks per link', value: (links.length ? totalClicks / links.length : 0).toFixed(1) },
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