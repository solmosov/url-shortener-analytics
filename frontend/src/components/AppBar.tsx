import NotificationBell from '@/features/notifications/components/NotificationBell';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { MotionConfig, motion } from 'motion/react';
import UserMenu from './UserMenu';

interface PrimaryAppBarProps {
  mobileOpen: boolean;
  onMenuClick: () => void;
}

const spring = { type: 'spring', stiffness: 400, damping: 28 } as const;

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
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 4 });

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

          <UserMenu />
        </Toolbar>
      </AppBar>

    </MotionConfig>
  );
}