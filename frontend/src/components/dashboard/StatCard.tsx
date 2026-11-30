import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

interface StatCardProps {
  label: string;
  value: string;
  change: number;
}

export default function StatCard({ label, value, change }: StatCardProps) {
  const positive = change >= 0;

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {label}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 600 }} gutterBottom>
          {value}
        </Typography>
        <Chip
          size="small"
          color={positive ? 'success' : 'error'}
          icon={positive ? <TrendingUpIcon /> : <TrendingDownIcon />}
          label={`${positive ? '+' : ''}${change}% vs last week`}
        />
      </CardContent>
    </Card>
  );
}
