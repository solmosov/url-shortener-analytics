import Alert from '@mui/material/Alert';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { LineChart } from '@mui/x-charts/LineChart';
import { useMemo } from 'react';
import { useVisitorsStatsQuery } from '@/features/analytics/api/analytics';

const visitorsColor = '#1976d2';
const uniqueColor = '#9c27b0';

const formatLabel = (value: string) =>
  new Date(value).toLocaleDateString('en-US', { weekday: 'short' });

export default function ClicksChart() {
  const { data, isLoading, error } = useVisitorsStatsQuery('7d');

  const labels = useMemo(() => (data?.labels ?? []).map(formatLabel), [data]);

  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6">Visitors overview</Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Last 7 days
        </Typography>

        {error && <Alert severity="error">{error.message}</Alert>}

        {isLoading ? (
          <Skeleton variant="rounded" height={300} />
        ) : (
          <LineChart
            height={300}
            xAxis={[{ scaleType: 'point', data: labels }]}
            series={[
              {
                id: 'visitors',
                data: data?.visitors ?? [],
                label: 'Visitors',
                area: true,
                color: visitorsColor,
                showMark: false,
              },
              {
                id: 'unique',
                data: data?.unique_visitors ?? [],
                label: 'Unique visitors',
                area: true,
                color: uniqueColor,
                showMark: false,
              },
            ]}
            sx={{
              '& .MuiAreaElement-series-visitors': { fill: "url('#visitorsGradient')" },
              '& .MuiAreaElement-series-unique': { fill: "url('#uniqueGradient')" },
            }}
          >
            <defs>
              <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={visitorsColor} stopOpacity={0.5} />
                <stop offset="100%" stopColor={visitorsColor} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="uniqueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={uniqueColor} stopOpacity={0.5} />
                <stop offset="100%" stopColor={uniqueColor} stopOpacity={0} />
              </linearGradient>
            </defs>
          </LineChart>
        )}
      </CardContent>
    </Card>
  );
}