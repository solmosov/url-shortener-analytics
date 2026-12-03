export type CountryClicks = { id: string; name: string; clicks: number };
export type Breakdown = { label: string; value: number };

const DAYS = 730;

function buildDailyClicks() {
  const today = new Date();
  return Array.from({ length: DAYS }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (DAYS - 1 - i));
    const wave = Math.sin(i / 4) * 40 + Math.cos(i / 9) * 25;
    const weekend = i % 7 === 5 || i % 7 === 6 ? -40 : 0;
    const clicks = Math.round(220 + i * 2.2 + wave + weekend);
    const visitors = Math.round(clicks * (0.58 + Math.sin(i / 6) * 0.04));
    return { date, clicks, visitors };
  });
}

export const dailyClicks = buildDailyClicks();

export const devices: Breakdown[] = [
  { label: 'Mobile', value: 15840 },
  { label: 'Desktop', value: 14920 },
  { label: 'Tablet', value: 2310 },
  { label: 'Other', value: 410 },
];

export const browsers: Breakdown[] = [
  { label: 'Chrome', value: 14210 },
  { label: 'Safari', value: 9870 },
  { label: 'Firefox', value: 3120 },
  { label: 'Edge', value: 2980 },
  { label: 'Samsung Internet', value: 1840 },
  { label: 'Other', value: 1460 },
];

export const operatingSystems: Breakdown[] = [
  { label: 'Android', value: 10450 },
  { label: 'Windows', value: 8120 },
  { label: 'iOS', value: 6920 },
  { label: 'macOS', value: 3890 },
  { label: 'Linux', value: 1280 },
  { label: 'Other', value: 520 },
];

export const referrers: Breakdown[] = [
  { label: 'Direct', value: 11200 },
  { label: 'Telegram', value: 8350 },
  { label: 'Google', value: 4980 },
  { label: 'Instagram', value: 3720 },
  { label: 'X (Twitter)', value: 2640 },
  { label: 'LinkedIn', value: 1550 },
];

export const countries: CountryClicks[] = [
  { id: '840', name: 'United States', clicks: 9820 },
  { id: '860', name: 'Uzbekistan', clicks: 7410 },
  { id: '643', name: 'Russia', clicks: 4980 },
  { id: '276', name: 'Germany', clicks: 3260 },
  { id: '826', name: 'United Kingdom', clicks: 2840 },
  { id: '356', name: 'India', clicks: 2630 },
  { id: '792', name: 'Turkey', clicks: 2150 },
  { id: '398', name: 'Kazakhstan', clicks: 1870 },
  { id: '076', name: 'Brazil', clicks: 1620 },
  { id: '250', name: 'France', clicks: 1480 },
  { id: '392', name: 'Japan', clicks: 1210 },
  { id: '124', name: 'Canada', clicks: 1130 },
  { id: '410', name: 'South Korea', clicks: 940 },
  { id: '036', name: 'Australia', clicks: 860 },
  { id: '156', name: 'China', clicks: 520 },
];

export const hourlyClicks: number[] = Array.from({ length: 24 }, (_, hour) =>
  Math.round(120 + 90 * Math.sin(((hour - 9) / 24) * 2 * Math.PI) + (hour >= 18 && hour <= 22 ? 60 : 0)),
);