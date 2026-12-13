import ThemeModeToggle from '@/components/ThemeModeToggle';
import SettingsSection from './SettingsSection';

export default function AppearanceSection() {
  return (
    <SettingsSection title="Appearance" description="Choose how the dashboard looks." badge="This browser">
      <ThemeModeToggle />
    </SettingsSection>
  );
}