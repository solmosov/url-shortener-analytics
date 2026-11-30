import AppearanceSection from '@/components/settings/AppearanceSection';
import DangerZone from '@/components/settings/DangerZone';
import PreferencesSection from '@/components/settings/PreferencesSection';
import ProfileSection from '@/components/settings/ProfileSection';
import SecuritySection from '@/components/settings/SecuritySection';
import SessionSection from '@/components/settings/SessionSection';
import { PersonOutlined } from '@mui/icons-material';
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import TuneIcon from '@mui/icons-material/Tune';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router';

const tabs = [
  {
    value: 'profile',
    label: 'Profile',
    icon: <PersonOutlined fontSize="small" />,
    content: <ProfileSection />,
  },
  {
    value: 'appearance',
    label: 'Appearance',
    icon: <BrushOutlinedIcon fontSize="small" />,
    content: <AppearanceSection />,
  },
  {
    value: 'preferences',
    label: 'Preferences',
    icon: <TuneIcon fontSize="small" />,
    content: <PreferencesSection />,
  },
  {
    value: 'security',
    label: 'Security',
    icon: <LockOutlinedIcon fontSize="small" />,
    content: (
      <>
        <SecuritySection />
        <SessionSection />
        <DangerZone />
      </>
    ),
  },
] satisfies { value: string; label: string; icon: ReactNode; content: ReactNode }[];

type TabValue = (typeof tabs)[number]['value'];

function isTabValue(value: string | null): value is TabValue {
  return tabs.some((tab) => tab.value === value);
}

export default function SettingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('tab');
  const current: TabValue = isTabValue(param) ? param : tabs[0].value;
  const activeTab = tabs.find((tab) => tab.value === current) ?? tabs[0];

  const handleChange = (_: unknown, value: TabValue) => {
    setSearchParams(value === tabs[0].value ? {} : { tab: value }, { replace: true });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 840 }}>
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        Settings
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={current}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          aria-label="Settings sections"
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.label}
              icon={tab.icon}
              iconPosition="start"
              id={`settings-tab-${tab.value}`}
              aria-controls={`settings-panel-${tab.value}`}
              sx={{ minHeight: 48 }}
            />
          ))}
        </Tabs>
      </Box>

      <Box
        role="tabpanel"
        id={`settings-panel-${activeTab.value}`}
        aria-labelledby={`settings-tab-${activeTab.value}`}
        sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
      >
        {activeTab.content}
      </Box>
    </Box>
  );
}