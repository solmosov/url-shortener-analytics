import NotificationBell from '@/features/notifications/components/NotificationBell';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { MotionConfig, motion, type Variants } from 'motion/react';
import { useState, type MouseEvent } from 'react';
import useAuth from '../features/auth/hooks/useAuth';

interface PrimaryAppBarProps {
  mobileOpen: boolean;
  onMenuClick: () => void;
}

const spring = { type: 'spring', stiffness: 400, damping: 28 } as const;

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.05, staggerChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 12 },
  visible: { opacity: 1, x: 0, transition: spring },
};

const menuId = 'primary-account-menu';

function MenuToggleIcon({ open }: { open: boolean }) {
  const lines = [
    { top: 2, animate: { y: open ? 6 : 0, rotate: open ? 45 : 0 } },
    { top: 8, animate: { opacity: open ? 0 : 1, scaleX: open ? 0 : 1 } },
    { top: 14, animate: { y: open ? -6 : 0, rotate: open ? -45 : 0 } },
  ];

  return (
    <Box component="span" sx={{ position: 'relative', display: 'block', width: 20, height: 18, m: '3px' }}>
      {lines.map((line) => (
        <motion.span
          key={line.top}
          initial={false}
          animate={line.animate}
          transition={spring}
          style={{
            position: 'absolute',
            top: line.top,
            left: 0,
            width: '100%',
            height: 2,
            borderRadius: 2,
            background: 'currentColor',
          }}
        />
      ))}
    </Box>
  );
}

export default function PrimaryAppBar({ mobileOpen, onMenuClick }: PrimaryAppBarProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const isMenuOpen = Boolean(anchorEl);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 4 });
  const { logout } = useAuth();

  const handleMenuOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleMenuClose();
    logout();
  };

  return (
    <MotionConfig reducedMotion="user">
      <AppBar
        component={motion.header}
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', duration: 0.6, bounce: 0.15 }}
        position="fixed"
        elevation={scrolled ? 6 : 0}
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          transition: (theme) => theme.transitions.create('box-shadow'),
        }}
      >
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label={mobileOpen ? 'close drawer' : 'open drawer'}
            aria-expanded={mobileOpen}
            onClick={onMenuClick}
            sx={{ mr: 1, display: { md: 'none' } }}
          >
            <MenuToggleIcon open={mobileOpen} />
          </IconButton>

          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 700 }}>
            URL Shortener
          </Typography>

          <Box sx={{ flexGrow: 1 }} />
          <NotificationBell />

          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} transition={spring}>
            <IconButton
              size="large"
              edge="end"
              color="inherit"
              aria-label="account of current user"
              aria-controls={isMenuOpen ? menuId : undefined}
              aria-expanded={isMenuOpen}
              aria-haspopup="true"
              onClick={handleMenuOpen}
              sx={{
                bgcolor: isMenuOpen ? 'rgba(255, 255, 255, 0.18)' : 'transparent',
                transition: (theme) => theme.transitions.create('background-color'),
              }}
            >
              <AccountCircle />
            </IconButton>
          </motion.div>
        </Toolbar>
      </AppBar>

      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={isMenuOpen}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: { sx: { mt: 1, minWidth: 180 } },
          list: {
            component: motion.ul,
            variants: listVariants,
            initial: 'hidden',
            animate: 'visible',
          } as object,
        }}
      >
        <MenuItem onClick={handleMenuClose}>
          <motion.span variants={itemVariants} style={{ display: 'flex', alignItems: 'center' }}>
            <ListItemIcon>
              <SettingsIcon fontSize="small" />
            </ListItemIcon>
            Settings
          </motion.span>
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <motion.span variants={itemVariants} style={{ display: 'flex', alignItems: 'center' }}>
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            Logout
          </motion.span>
        </MenuItem>
      </Menu>
    </MotionConfig>
  );
}