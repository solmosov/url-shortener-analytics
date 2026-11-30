import DashboardIcon from '@mui/icons-material/Dashboard';
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import BarChartIcon from '@mui/icons-material/BarChart';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import SettingsIcon from '@mui/icons-material/Settings';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import type { Theme } from '@mui/material/styles';
import { Link, useLocation } from 'react-router';
import { NotificationsActive } from '@mui/icons-material';

export const DRAWER_WIDTH = 240;

const mainItems = [
  { label: 'Dashboard', to: '/', icon: <DashboardIcon /> },
  { label: 'My Links', to: '/links', icon: <InsertLinkIcon /> },
  { label: 'Analytics', to: '/analytics', icon: <BarChartIcon /> },
  { label: 'QR Codes', to: '/qr-codes', icon: <QrCode2Icon /> },
  { label: 'Notifications', to: '/notifications', icon: <NotificationsActive /> },
];

const secondaryItems = [
  { label: 'Settings', to: '/settings', icon: <SettingsIcon /> },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const drawerSx = {
  zIndex: (theme: Theme) => theme.zIndex.appBar - 1,
  '& .MuiDrawer-paper': {
    width: DRAWER_WIDTH,
    boxSizing: 'border-box',
    zIndex: (theme: Theme) => theme.zIndex.appBar - 1,
  },
};

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const { pathname } = useLocation();

  const isSelected = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  const renderItems = (items: typeof mainItems) =>
    items.map((item) => (
      <ListItem key={item.to} disablePadding>
        <ListItemButton
          component={Link}
          to={item.to}
          selected={isSelected(item.to)}
          onClick={onClose}
        >
          <ListItemIcon>{item.icon}</ListItemIcon>
          <ListItemText primary={item.label} />
        </ListItemButton>
      </ListItem>
    ));

  const content = (
    <Box sx={{ overflow: 'auto' }}>
      <Toolbar />
      <List>{renderItems(mainItems)}</List>
      <Divider />
      <List>{renderItems(secondaryItems)}</List>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
      aria-label="sidebar navigation"
    >
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{ ...drawerSx, display: { xs: 'block', md: 'none' } }}
      >
        {content}
      </Drawer>
      <Drawer
        variant="permanent"
        open
        sx={{ ...drawerSx, display: { xs: 'none', md: 'block' } }}
      >
        {content}
      </Drawer>
    </Box>
  );
}
