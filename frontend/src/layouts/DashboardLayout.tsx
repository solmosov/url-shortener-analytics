import { useForegroundPush } from '@/features/notification-devices/hooks/usePushSubscription';
import { useNotificationSettings } from '@/features/notifications/hooks/useNotificationSettings';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { useState } from 'react';
import { Outlet } from 'react-router';
import PrimaryAppBar from '../components/AppBar';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggle = () => setMobileOpen((prev) => !prev);

  const { settings } = useNotificationSettings();

  useForegroundPush(Boolean(settings?.channels.push.enabled));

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