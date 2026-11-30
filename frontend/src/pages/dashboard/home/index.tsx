import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ClicksChart from '@/components/dashboard/ClickChart';
import RecentLinksTable from '@/components/dashboard/RecentLinksTable';
import ShortenForm from '@/components/dashboard/ShortenForm';
import StatCard from '@/components/dashboard/StatCard';
import TopLinks from '@/components/dashboard/TopLinks';
import { stats } from '@/data/mockDashboard';

export default function HomePage() {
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
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
        }}
      >
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
        }}
      >
        <ClicksChart />
        <TopLinks />
      </Box>

      <RecentLinksTable />
    </Box>
  );
}
