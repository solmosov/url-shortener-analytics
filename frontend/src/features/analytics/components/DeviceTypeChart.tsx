import { useVisitorsByDeviceTypeQuery } from '@/features/analytics/api/analytics';
import Panel from '@/features/analytics/components/Panel';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { PieChart } from '@mui/x-charts/PieChart';
import { useMemo } from 'react';

const deviceLabels: Record<string, string> = {
  DESKTOP: 'Desktop',
  MOBILE: 'Mobile',
  TABLET: 'Tablet',
  OTHER: 'Other',
};

export default function DeviceTypeChart() {
  const { data, isLoading, error } = useVisitorsByDeviceTypeQuery();

  const chartData = useMemo(
    () =>
      (data ?? []).map((item, index) => ({
        id: index,
        label: deviceLabels[item.device_type] ?? item.device_type,
        value: item.total,
      })),
    [data],
  );

  return (
    <Panel title="Devices" subtitle="Visitors by device type">
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress size={28} />
        </Box>
      ) : error ? (
        <Alert severity="error">{error.message}</Alert>
      ) : chartData.length === 0 ? (
        <Typography color="text.secondary" sx={{ py: 6, textAlign: 'center' }}>
          No data
        </Typography>
      ) : (
        <PieChart
          height={240}
          series={[
            {
              innerRadius: 60,
              outerRadius: 100,
              paddingAngle: 2,
              cornerRadius: 4,
              data: chartData,
            },
          ]}
        />
      )}
    </Panel>
  );
}