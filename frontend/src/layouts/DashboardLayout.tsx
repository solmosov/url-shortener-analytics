import { useChannel } from '@/features/notification-channel/hooks/useChannel';
import { useForegroundPush } from '@/features/notification-devices/hooks/usePushSubscription';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { useState } from 'react';
import { Outlet } from 'react-router';
import PrimaryAppBar from '../components/AppBar';
import Sidebar from '../components/Sidebar';
import { useRealtimeAnalytics } from '@/features/realtime/hooks/useRealtimeAnalytics';

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggle = () => setMobileOpen((prev) => !prev);

  const { channel: pushChannel } = useChannel('PUSH');

  useForegroundPush(Boolean(pushChannel?.enabled));

  useRealtimeAnalytics();

  return (
    <Box sx={{ display: 'flex' }}>
      <PrimaryAppBar mobileOpen={mobileOpen} onMenuClick={handleToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <Box component="main" sx={{ flexGrow: 1, p: 3, minWidth: 0 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}