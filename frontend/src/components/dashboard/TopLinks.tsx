import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import LinearProgress from '@mui/material/LinearProgress';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { links } from '../../data/mockDashboard';

export default function TopLinks() {
  const top = [...links].sort((a, b) => b.clicks - a.clicks).slice(0, 4);
  const max = top[0].clicks;

  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Top links
        </Typography>
        <List disablePadding>
          {top.map((link, index) => (
            <ListItem key={link.id} disableGutters alignItems="flex-start">
              <ListItemAvatar>
                <Avatar sx={{ width: 32, height: 32, fontSize: 14 }}>
                  {index + 1}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={link.title}
                secondary={
                  <>
                    <Typography
                      component="span"
                      variant="caption"
                      color="text.secondary"
                    >
                      {link.shortUrl} · {link.clicks.toLocaleString()} clicks
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={(link.clicks / max) * 100}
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
