import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { useMemo, useState } from 'react';
import { feature } from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';
import type { CountryClicks } from '../../../data/mockAnalytics';

const WIDTH = 960;
const HEIGHT = 480;

const allCountries = feature(worldData, worldData.objects.countries);
const visibleCountries = {
  type: 'FeatureCollection' as const,
  features: allCountries.features.filter((item) => item.properties.name !== 'Antarctica'),
};
const pathGenerator = geoPath(geoNaturalEarth1().fitSize([WIDTH, HEIGHT], visibleCountries));

const shapes = visibleCountries.features.map((item) => ({
  id: String(item.id),
  name: item.properties.name,
  d: pathGenerator(item) ?? '',
}));

export default function WorldMap({ data }: { data: CountryClicks[] }) {
  const theme = useTheme();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const byId = useMemo(() => new Map(data.map((item) => [item.id, item])), [data]);
  const max = useMemo(() => Math.max(...data.map((item) => item.clicks), 1), [data]);

  const hoveredShape = shapes.find((shape) => shape.id === hoveredId);
  const hoveredClicks = hoveredId ? byId.get(hoveredId)?.clicks : undefined;

  return (
    <Box sx={{ position: 'relative' }}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Clicks by country"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {shapes.map((shape) => {
          const item = byId.get(shape.id);
          const isHovered = hoveredId === shape.id;
          const fill = item
            ? alpha(theme.palette.primary.main, 0.2 + 0.8 * Math.sqrt(item.clicks / max))
            : theme.palette.action.hover;

          return (
            <path
              key={shape.id}
              d={shape.d}
              fill={fill}
              stroke={isHovered ? theme.palette.text.primary : theme.palette.background.paper}
              strokeWidth={isHovered ? 1.2 : 0.5}
              onMouseEnter={() => setHoveredId(shape.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setHoveredId(shape.id)}
            />
          );
        })}
      </svg>

      <Box
        sx={{
          position: 'absolute',
          top: 8,
          left: 8,
          px: 1.5,
          py: 0.75,
          borderRadius: 1,
          bgcolor: 'background.paper',
          border: 1,
          borderColor: 'divider',
          minWidth: 160,
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {hoveredShape ? hoveredShape.name : 'Hover a country'}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {hoveredShape
            ? hoveredClicks !== undefined
              ? `${hoveredClicks.toLocaleString()} clicks`
              : 'No clicks'
            : 'to see its clicks'}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
        <Typography variant="caption" color="text.secondary">
          Fewer
        </Typography>
        <Box
          sx={{
            flex: 1,
            maxWidth: 160,
            height: 8,
            borderRadius: 4,
            background: `linear-gradient(to right, ${alpha(theme.palette.primary.main, 0.2)}, ${theme.palette.primary.main})`,
          }}
        />
        <Typography variant="caption" color="text.secondary">
          More
        </Typography>
      </Box>
    </Box>
  );
}