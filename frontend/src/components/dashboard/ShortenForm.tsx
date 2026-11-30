import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState, type SubmitEvent } from 'react';
import { buildShortUrl, useCreateLinkMutation } from '../../features/links/api/links';

export default function ShortenForm() {
  const [url, setUrl] = useState('');
  const createLink = useCreateLinkMutation();

  const shortUrl = createLink.data ? buildShortUrl(createLink.data.short_code) : null;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const originalUrl = url.trim();
    if (!originalUrl) return;
    createLink.mutate(
      { original_url: originalUrl },
      { onSuccess: () => setUrl('') },
    );
  };

  const handleCopy = () => {
    if (shortUrl) navigator.clipboard.writeText(shortUrl);
  };

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Shorten a new link
        </Typography>
        <Stack component="form" onSubmit={handleSubmit} noValidate direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            fullWidth
            size="small"
            type="url"
            label="Paste your long URL"
            placeholder="https://example.com/very/long/link"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={createLink.isPending || !url.trim()}
            sx={{ whiteSpace: 'nowrap', px: 4 }}
          >
            {createLink.isPending ? <CircularProgress size={22} color="inherit" /> : 'Shorten'}
          </Button>
        </Stack>
        {createLink.error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {createLink.error.message}
          </Alert>
        )}
        {shortUrl && (
          <Alert
            severity="success"
            sx={{ mt: 2 }}
            action={
              <IconButton size="small" aria-label="copy short link" onClick={handleCopy}>
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            }
          >
            Your short link: <strong>{shortUrl}</strong>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}