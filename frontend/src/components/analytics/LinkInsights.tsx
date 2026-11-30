import { buildShortUrl, type Link as ShortLink } from '@/features/links/api/links';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useMemo, useState } from 'react';
import Panel from './Panel';

const DAY_MS = 24 * 60 * 60 * 1000;

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function ShortLinkAnchor({ link }: { link: ShortLink }) {
  return (
    <Link href={buildShortUrl(link.short_code)} target="_blank" rel="noopener noreferrer" underline="hover">
      {link.short_code}
    </Link>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <Typography variant="body2" color="text.secondary">
      {text}
    </Typography>
  );
}

export default function LinkInsights({ links }: { links: ShortLink[] }) {
  const [now] = useState(() => Date.now());

  const insights = useMemo(() => {
    const isExpired = (link: ShortLink) => !!link.expires_at && new Date(link.expires_at).getTime() < now;

    const expired = links.filter(isExpired);
    const inactive = links.filter((link) => !link.is_active && !isExpired(link));
    const active = links.filter((link) => link.is_active && !isExpired(link));

    const topLinks = [...links].sort((a, b) => b.total_clicks - a.total_clicks).slice(0, 5);

    const expiringSoon = active
      .filter((link) => link.expires_at && new Date(link.expires_at).getTime() - now <= 7 * DAY_MS)
      .sort((a, b) => new Date(a.expires_at!).getTime() - new Date(b.expires_at!).getTime())
      .slice(0, 5);

    const noClicks = links.filter((link) => link.total_clicks === 0);

    return { active, inactive, expired, topLinks, expiringSoon, noClicks };
  }, [links, now]);

  const total = links.length;
  const maxClicks = insights.topLinks[0]?.total_clicks ?? 0;
  const statusParts = [
    { label: 'Active', count: insights.active.length, color: 'success.main' },
    { label: 'Inactive', count: insights.inactive.length, color: 'text.disabled' },
    { label: 'Expired', count: insights.expired.length, color: 'warning.main' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' } }}>
        <Panel title="Top performing links" subtitle="Ranked by total clicks">
          {insights.topLinks.length === 0 ? (
            <Empty text="No links yet." />
          ) : (
            <Stack spacing={2}>
              {insights.topLinks.map((link, index) => (
                <Box key={link.id}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 0.5 }}>
                    <Typography variant="body2" noWrap sx={{ mr: 2 }}>
                      {index + 1}. <ShortLinkAnchor link={link} />
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {link.total_clicks.toLocaleString()}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={maxClicks ? (link.total_clicks / maxClicks) * 100 : 0}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              ))}
            </Stack>
          )}
        </Panel>

        <Panel title="Link status" subtitle="Share of all links">
          {total === 0 ? (
            <Empty text="No links yet." />
          ) : (
            <>
              <Box sx={{ display: 'flex', height: 12, borderRadius: 6, overflow: 'hidden', mb: 2 }}>
                {statusParts
                  .filter((part) => part.count > 0)
                  .map((part) => (
                    <Box key={part.label} sx={{ width: `${(part.count / total) * 100}%`, bgcolor: part.color }} />
                  ))}
              </Box>
              <Stack spacing={1}>
                {statusParts.map((part) => (
                  <Box key={part.label} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: part.color }} />
                      <Typography variant="body2">{part.label}</Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {part.count} ({Math.round((part.count / total) * 100)}%)
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </>
          )}
        </Panel>
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Panel title="Expiring soon" subtitle="Active links that expire within 7 days">
          {insights.expiringSoon.length === 0 ? (
            <Empty text="Nothing is expiring soon." />
          ) : (
            <Stack spacing={1.5}>
              {insights.expiringSoon.map((link) => (
                <Box key={link.id} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <ShortLinkAnchor link={link} />
                  <Typography variant="body2" color="text.secondary">
                    {formatDate(link.expires_at!)}
                  </Typography>
                </Box>
              ))}
            </Stack>
          )}
        </Panel>

        <Panel
          title="Links without clicks"
          subtitle={`${insights.noClicks.length} of ${total} links have never been clicked`}
        >
          {insights.noClicks.length === 0 ? (
            <Empty text="Every link has at least one click." />
          ) : (
            <Stack spacing={1.5}>
              {insights.noClicks.slice(0, 5).map((link) => (
                <Box key={link.id} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <ShortLinkAnchor link={link} />
                  <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 220 }}>
                    {link.original_url}
                  </Typography>
                </Box>
              ))}
            </Stack>
          )}
        </Panel>
      </Box>
    </Box>
  );
}