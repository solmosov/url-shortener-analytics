import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useColorScheme } from '@mui/material/styles';
import SettingsSection from './SettingsSection';

type Mode = 'light' | 'dark' | 'system';

export default function AppearanceSection() {
  const { mode, setMode } = useColorScheme();

  return (
    <SettingsSection title="Appearance" description="Choose how the dashboard looks." badge="This browser">
      <ToggleButtonGroup
        exclusive
        size="small"
        value={mode ?? 'system'}
        onChange={(_, value: Mode | null) => value && setMode(value)}
      >
        <ToggleButton value="light" sx={{ gap: 1, px: 2 }}>
          <LightModeIcon fontSize="small" />
          Light
        </ToggleButton>
        <ToggleButton value="dark" sx={{ gap: 1, px: 2 }}>
          <DarkModeIcon fontSize="small" />
          Dark
        </ToggleButton>
        <ToggleButton value="system" sx={{ gap: 1, px: 2 }}>
          <SettingsBrightnessIcon fontSize="small" />
          System
        </ToggleButton>
      </ToggleButtonGroup>
    </SettingsSection>
  );
}