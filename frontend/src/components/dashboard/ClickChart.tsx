import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { LineChart } from '@mui/x-charts/LineChart';
import { clicksSeries } from '../../data/mockDashboard';

const clicksColor = '#1976d2';
const visitorsColor = '#9c27b0';

export default function ClicksChart() {
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6">Clicks overview</Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Last 7 days
        </Typography>
        <LineChart
          height={300}
          xAxis={[{ scaleType: 'point', data: clicksSeries.labels }]}
          series={[
            {
              id: 'clicks',
              data: clicksSeries.clicks,
              label: 'Clicks',
              area: true,
              color: clicksColor,
              showMark: false,
            },
            {
              id: 'visitors',
              data: clicksSeries.uniqueVisitors,
              label: 'Unique visitors',
              area: true,
              color: visitorsColor,
              showMark: false,
            },
          ]}
          sx={{
            '& .MuiAreaElement-series-clicks': { fill: "url('#clicksGradient')" },
            '& .MuiAreaElement-series-visitors': { fill: "url('#visitorsGradient')" },
          }}
        >
          <defs>
            <linearGradient id="clicksGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={clicksColor} stopOpacity={0.5} />
              <stop offset="100%" stopColor={clicksColor} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={visitorsColor} stopOpacity={0.5} />
              <stop offset="100%" stopColor={visitorsColor} stopOpacity={0} />
            </linearGradient>
          </defs>
        </LineChart>
      </CardContent>
    </Card>
  );
}
