import ThemeModeToggle from '@/components/ThemeModeToggle';
import useAuth from '@/features/auth/hooks/useAuth';
import { spring } from '@/lib/motion';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import TuneIcon from '@mui/icons-material/Tune';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Popover from '@mui/material/Popover';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { motion, type Variants } from 'motion/react';
import { useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router';

const SETTINGS_PATH = '/settings';

const links = [
  { tab: 'profile', label: 'Profile', Icon: PersonOutlinedIcon, to: SETTINGS_PATH },
  { tab: 'preferences', label: 'Preferences', Icon: TuneIcon, to: `${SETTINGS_PATH}?tab=preferences` },
  { tab: 'security', label: 'Security', Icon: LockOutlinedIcon, to: `${SETTINGS_PATH}?tab=security` },
];

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.05, staggerChildren: 0.04 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 12 },
  visible: { opacity: 1, x: 0, transition: spring },
};

const popoverId = 'account-popover';

export default function UserMenu() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const isOpen = Boolean(anchorEl);
  const { pathname, search } = useLocation();
  const { logout } = useAuth();
  const activeTab = pathname === SETTINGS_PATH ? (new URLSearchParams(search).get('tab') ?? 'profile') : null;

  const handleOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleClose();
    logout();
  };

  return (
    <>
      <Tooltip title={isOpen ? '' : 'Account'}>
        <IconButton
          component={motion.button}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          size="large"
          edge="end"
          color="inherit"
          aria-label="Account"
          aria-controls={isOpen ? popoverId : undefined}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          onClick={handleOpen}
          sx={{
            bgcolor: isOpen ? 'rgba(255, 255, 255, 0.18)' : 'transparent',
            transition: (theme) => theme.transitions.create('background-color'),
          }}
        >
          <AccountCircle />
        </IconButton>
      </Tooltip>

      <Popover
        anchorEl={anchorEl}
        open={isOpen}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            id: popoverId,
            role: 'dialog',
            'aria-label': 'Account menu',
            sx: { mt: 1, width: 280, borderRadius: 2 },
          },
        }}
      >
        <motion.div variants={listVariants} initial="hidden" animate="visible">
          <List component="nav" aria-label="Account settings" sx={{ p: 1 }}>
            {links.map(({ tab, label, Icon, to }) => (
              <motion.div key={tab} variants={itemVariants}>
                <ListItemButton
                  component={Link}
                  to={to}
                  selected={activeTab === tab}
                  aria-current={activeTab === tab ? 'page' : undefined}
                  onClick={handleClose}
                  sx={{ borderRadius: 1 }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Icon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={label} />
                </ListItemButton>
              </motion.div>
            ))}
          </List>

          <Divider />

          <Box component={motion.div} variants={itemVariants} sx={{ p: 2 }}>
            <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
              Theme
            </Typography>
            <ThemeModeToggle compact />
          </Box>

          <Divider />

          <Box component={motion.div} variants={itemVariants} sx={{ p: 1 }}>
            <ListItemButton onClick={handleLogout} sx={{ borderRadius: 1, color: 'error.main' }}>
              <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Log out" />
            </ListItemButton>
          </Box>
        </motion.div>
      </Popover>
    </>
  );
}