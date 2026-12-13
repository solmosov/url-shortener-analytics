import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import { useColorScheme } from '@mui/material/styles';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

type Mode = 'light' | 'dark' | 'system';

const options = [
  { value: 'light', label: 'Light', Icon: LightModeIcon },
  { value: 'dark', label: 'Dark', Icon: DarkModeIcon },
  { value: 'system', label: 'System', Icon: SettingsBrightnessIcon },
] as const;

export default function ThemeModeToggle({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useColorScheme();

  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      fullWidth={compact}
      aria-label="Theme"
      value={mode ?? 'system'}
      onChange={(_, value: Mode | null) => value && setMode(value)}
    >
      {options.map(({ value, label, Icon }) => (
        <ToggleButton
          key={value}
          value={value}
          sx={compact ? { flexDirection: 'column', gap: 0.5, textTransform: 'none' } : { gap: 1, px: 2 }}
        >
          <Icon fontSize="small" />
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}