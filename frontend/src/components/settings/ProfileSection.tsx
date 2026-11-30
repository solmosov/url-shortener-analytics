import useAuth from '@/features/auth/hooks/useAuth';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import SettingsSection from './SettingsSection';

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function ProfileSection() {
  const { user, isUserLoading } = useAuth();

  return (
    <SettingsSection title="Profile" description="Your account details.">
      {isUserLoading || !user ? (
        <Skeleton variant="rounded" height={160} />
      ) : (
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3 }}>
          <Avatar sx={{ width: 72, height: 72, fontSize: 28 }}>{getInitials(user.full_name)}</Avatar>
          <Box sx={{ flex: 1, display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
            <TextField label="Full name" value={user.full_name.trim()} size="small" slotProps={{ input: { readOnly: true } }} />
            <TextField label="Username" value={user.username} size="small" slotProps={{ input: { readOnly: true } }} />
            <Box sx={{ gridColumn: { md: '1 / -1' } }}>
              <Typography variant="caption" color="text.secondary">
                Member since {formatDate(user.created_at)}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </SettingsSection>
  );
}