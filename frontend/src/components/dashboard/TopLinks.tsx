import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress from '@mui/material/LinearProgress';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { useLinksQuery } from '../../features/links/api/links';


export default function TopLinks() {
  const { data, isPending } = useLinksQuery({ page: 0, size: 4, sort: 'totalClick,desc' });
  const top = data?.content ?? [];
  const max = top[0]?.total_clicks ?? 0;

  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Top links
        </Typography>

        {isPending && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress size={24} />
          </Box>
        )}

        {!isPending && top.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            No links yet.
          </Typography>
        )}

        <List disablePadding>
          {top.map((link, index) => (
            <ListItem key={link.id} disableGutters alignItems="flex-start">
              <ListItemAvatar>
                <Avatar sx={{ width: 32, height: 32, fontSize: 14 }}>{index + 1}</Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={link.short_code}
                secondary={
                  <>
                    <Typography component="span" variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
                      {link.original_url}
                    </Typography>
                    <Typography component="span" variant="caption" color="text.secondary">
                      {link.total_clicks.toLocaleString()} clicks
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={max ? (link.total_clicks / max) * 100 : 0}
                      sx={{ mt: 0.5, borderRadius: 1 }}
                    />
                  </>
                }
                slotProps={{ secondary: { component: 'div' } }}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}