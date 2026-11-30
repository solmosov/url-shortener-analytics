export interface LinkItem {
  id: string;
  title: string;
  shortUrl: string;
  originalUrl: string;
  clicks: number;
  status: 'active' | 'expired';
  createdAt: string;
}

export const stats = [
  { label: 'Total Links', value: '1,284', change: 12.5 },
  { label: 'Total Clicks', value: '48,930', change: 8.2 },
  { label: 'Active Links', value: '1,102', change: 3.1 },
  { label: 'Avg. CTR', value: '4.7%', change: -1.4 },
];

export const clicksSeries = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  clicks: [820, 1240, 980, 1560, 1890, 1320, 1100],
  uniqueVisitors: [610, 940, 720, 1180, 1420, 980, 860],
};

export const links: LinkItem[] = [
  {
    id: '1',
    title: 'Product Launch',
    shortUrl: 'sho.rt/launch',
    originalUrl: 'https://example.com/blog/product-launch-2026',
    clicks: 4210,
    status: 'active',
    createdAt: '2026-11-25',
  },
  {
    id: '2',
    title: 'Black Friday Sale',
    shortUrl: 'sho.rt/bf26',
    originalUrl: 'https://example.com/shop/black-friday',
    clicks: 3890,
    status: 'active',
    createdAt: '2026-11-22',
  },
  {
    id: '3',
    title: 'Newsletter Signup',
    shortUrl: 'sho.rt/news',
    originalUrl: 'https://example.com/newsletter/subscribe',
    clicks: 2145,
    status: 'active',
    createdAt: '2026-11-18',
  },
  {
    id: '4',
    title: 'Summer Campaign',
    shortUrl: 'sho.rt/summer',
    originalUrl: 'https://example.com/campaigns/summer',
    clicks: 980,
    status: 'expired',
    createdAt: '2026-06-02',
  },
  {
    id: '5',
    title: 'Docs Homepage',
    shortUrl: 'sho.rt/docs',
    originalUrl: 'https://docs.example.com/getting-started',
    clicks: 760,
    status: 'active',
    createdAt: '2026-11-10',
  },
];
