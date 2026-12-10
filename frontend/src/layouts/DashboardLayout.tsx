import { useBrowserPermission } from '@/features/notifications/hooks/useBrowserPermission';
import { useNotificationSettings } from '@/features/notifications/hooks/useNotificationSettings';
import { useForegroundPush } from '@/features/notification-devices/hooks/usePushSubscription';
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
  const { permission } = useBrowserPermission();

  useForegroundPush(Boolean(settings?.channels.browser.enabled) && permission === 'granted');

  return (
    <Box sx={{ display: 'flex' }}>
      <PrimaryAppBar onMenuClick={handleToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <Box component="main" sx={{ flexGrow: 1, p: 3, minWidth: 0 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
